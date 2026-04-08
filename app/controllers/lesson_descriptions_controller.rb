class LessonDescriptionsController < InertiaController
  def create
    LessonDescriptionJob.perform_later(params[:stream_id], params[:topic])
    head :no_content
  end
end
