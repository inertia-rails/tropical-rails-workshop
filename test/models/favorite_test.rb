require "test_helper"

class FavoriteTest < ActiveSupport::TestCase
  test "should be valid with valid attributes" do
    favorite = Favorite.new(user: users(:student), course: courses(:guitar))
    assert favorite.valid?
  end
end
