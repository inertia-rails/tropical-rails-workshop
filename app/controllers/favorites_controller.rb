class FavoritesController < InertiaController
  # To simulate network latency for testing optimistic UI updates
  # before_action -> { sleep 1 }

  def create
    Current.user.favorites.find_or_create_by!(course_id: params[:course_id])
    respond_to do |format|
      format.html { redirect_back_or_to courses_path }
      format.json { render json: { favorited: true } }
    end
  end

  def destroy
    Current.user.favorites.find_by(course_id: params[:course_id])&.destroy
    respond_to do |format|
      format.html { redirect_back_or_to courses_path }
      format.json { render json: { favorited: false } }
    end
  end
end
