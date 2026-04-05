# frozen_string_literal: true

class HomeController < InertiaController
  def index
    @instructors = User.instructor.as_json(only: %i[id name])
    render inertia: {}
  end
end
