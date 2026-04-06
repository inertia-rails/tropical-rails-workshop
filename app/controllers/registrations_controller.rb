class RegistrationsController < InertiaController
  allow_unauthenticated_access only: %i[new create]

  def new
    render inertia: {}
  end

  def create
    user = User.new(registration_params)

    precognition!(user)
    if user.save
      start_new_session_for(user)
      redirect_to root_path, notice: "Welcome to Bossanertia, #{user.name}!"
    else
      redirect_to new_registration_path, inertia: { errors: user.errors.to_hash(true) }
    end
  end

  private

  def registration_params
    params.permit(:name, :email, :password, :password_confirmation)
          .merge(role: permitted_role)
  end

  def permitted_role
    User.roles.key?(params[:role]) ? params[:role] : "student"
  end
end
