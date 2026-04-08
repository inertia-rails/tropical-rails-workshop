class MessagesController < InertiaController
  def create
    course = Course.find(params[:course_id])
    course.messages.create!(body: params[:body], user: Current.user)

    head :no_content
  end
end
