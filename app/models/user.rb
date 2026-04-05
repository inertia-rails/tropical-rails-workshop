class User < ApplicationRecord
  has_secure_password
  has_many :sessions, dependent: :destroy

  enum :role, %w[student instructor].index_by(&:itself), default: "student"

  validates :name, presence: true
  validates :email, presence: true, uniqueness: true

  normalizes :email, with: ->(e) { e.strip.downcase }

  has_many :favorites, dependent: :destroy
  has_many :courses, foreign_key: :instructor_id, dependent: :destroy, inverse_of: :instructor
  has_many :enrollments, dependent: :destroy
  has_many :enrolled_courses, through: :enrollments, source: :course
end
