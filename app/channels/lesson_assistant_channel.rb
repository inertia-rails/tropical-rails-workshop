class LessonAssistantChannel < ApplicationCable::Channel
  def self.stream_name(stream_id) = "lesson_assistant_#{stream_id}"

  def subscribed
    stream_from self.class.stream_name(params[:stream_id])
  end
end
