# frozen_string_literal: true

class HomeController < InertiaController
  allow_unauthenticated_access

  def index
    @instructors = User.instructor.as_json(only: %i[id name])
    render inertia: { instructors: @instructors }
  end
end
