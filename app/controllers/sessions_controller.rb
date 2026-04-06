class SessionsController < InertiaController
  allow_unauthenticated_access only: %i[new create]
  rate_limit to: 10, within: 3.minutes, only: :create, with: -> { redirect_to new_session_path, alert: "Try again later." }

  def new
    render inertia: {}
  end

  def create
    if (user = User.authenticate_by(params.permit(:email, :password)))
      start_new_session_for user
      redirect_to after_authentication_url, notice: "Welcome back, #{user.name}!"
    else
      redirect_to new_session_path, inertia: {
        errors: { email: [ "Invalid email or password." ] }
      }
    end
  end

  def destroy
    terminate_session
    flash[:notice] = "You have been logged out."
    inertia_location root_path
  end
end
