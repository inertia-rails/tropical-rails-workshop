class LessonDescriptionJob < ApplicationJob
  queue_as :default

  def perform(stream_id, topic)
    channel = LessonAssistantChannel.stream_name(stream_id)
    chat = RubyLLM.chat(
      model: "openai/gpt-4o-mini",
      provider: :openrouter,
      assume_model_exists: true
    )

    prompt = <<~PROMPT
      Write a concise 2-sentence description for a music lesson on the topic: "#{topic}".
      Do not include a title, headings, or quotes. Just the description text.
    PROMPT

    chat.ask(prompt) do |chunk|
      next unless chunk.content

      ActionCable.server.broadcast(channel, { delta: chunk.content })
    end

    ActionCable.server.broadcast(channel, { done: true })
  rescue RubyLLM::Error => e
    ActionCable.server.broadcast(channel, { error: e.message, done: true })
  end
end
