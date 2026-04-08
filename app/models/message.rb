class Message < ApplicationRecord
  belongs_to :course
  belongs_to :user

  validates :body, presence: true

  after_create_commit do
    ActionCable.server.broadcast(
      MessagesChannel.stream_name(course_id),
      { message: as_json(only: %i[id body created_at], include: { user: { only: %i[id name] } }) }
    )
  end
end
