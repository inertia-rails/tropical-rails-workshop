require "test_helper"

class CourseTest < ActiveSupport::TestCase
  test "valid with valid attributes" do
    course = Course.new(title: "Guitar Basics", description: "Learn the basics of guitar", category: :guitar, level: :beginner, instructor: users(:instructor))
    assert course.valid?
  end
end
