# frozen_string_literal: true

class AboutController < ApplicationController
  allow_unauthenticated_access

  def index
    # Intentionally a plain HTML response — NOT an Inertia render.
    # This is the route we'll use in the demo to trigger the HTML modal.
  end
end
