require "test_helper"

class LessonTest < ActiveSupport::TestCase
  test "should be valid with valid attributes" do
    lesson = Lesson.new(title: "Sample Lesson", description: "A great lesson", course: courses(:guitar), duration_minutes: 30)
    assert lesson.valid?
  end
end
