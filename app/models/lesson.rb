class Lesson < ApplicationRecord
  belongs_to :course

  has_one_attached :cover_image

  scope :search, ->(query) { where("lower(title) LIKE ?", "%#{query.downcase}%") }
  scope :upcoming, -> { where("scheduled_at IS NULL OR scheduled_at > ?", Time.current) }
  scope :past, -> { where("scheduled_at <= ?", Time.current) }

  before_create :set_position

  validates :title, presence: true, length: { minimum: 5 }
  validates :description, presence: true, length: { minimum: 5 }
  validate :scheduled_at_must_be_in_future
  validates :duration_minutes, numericality: { only_integer: true, greater_than: 0 }

  def cover_image_url
    return unless cover_image.attached?

    Rails.application.routes.url_helpers.rails_blob_path(
      cover_image.variant(resize_to_limit: [ 800, 600 ]).processed,
      only_path: true
    )
  end

  private

  def set_position
    self.position = course.lessons.maximum(:position).to_i + 1
  end

  def scheduled_at_must_be_in_future
    return if scheduled_at.blank?

    errors.add(:scheduled_at, "must be in the future") if scheduled_at <= Time.current
  end
end
