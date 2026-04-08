class MessagesChannel < ApplicationCable::Channel
  def self.stream_name(course_id) = "course_#{course_id}_messages"

  def subscribed
    stream_from self.class.stream_name(params[:course_id])
  end
end
