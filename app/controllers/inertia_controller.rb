# frozen_string_literal: true

class InertiaController < ApplicationController
  # Share data with all Inertia responses
  # see https://inertia-rails.dev/guide/shared-data
  inertia_share(
    auth: -> { { user: Current.user&.as_json(only: %i[id name email role]) } }
  )
end
