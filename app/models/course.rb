class Course < ApplicationRecord
  belongs_to :instructor, class_name: "User"

  enum :category, %w[guitar singing dance].index_by(&:itself)
  enum :level, %w[beginner intermediate advanced].index_by(&:itself)

  scope :search, ->(query) { where("lower(title) LIKE ?", "%#{query.downcase}%") }
  scope :with_lessons, -> { merge(Lesson.with_attached_cover_image) }

  validates :title, presence: true, length: { minimum: 5 }
  validates :description, presence: true, length: { minimum: 10 }

  has_many :lessons, dependent: :destroy
  has_many :messages, dependent: :destroy
  has_many :enrollments, dependent: :destroy
  has_many :students, through: :enrollments, source: :user
  has_many :favorites, dependent: :destroy
  has_one_attached :cover_image

  def cover_image_url
    return unless cover_image.attached?

    Rails.application.routes.url_helpers.rails_blob_path(
      cover_image.variant(resize_to_limit: [ 800, 600 ]).processed,
      only_path: true
    )
  end

  def favorited_by?(user)
    return false unless user

    # raise "boom: favorited_by? exploded" # DEMO: uncomment to trigger an error
    user.favorites.loaded? ?
      user.favorites.any? { |f| f.course_id == id } :
      user.favorites.exists?(course_id: id)
  end
end
