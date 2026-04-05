class Message < ApplicationRecord
  belongs_to :course
  belongs_to :user

  validates :body, presence: true
end
