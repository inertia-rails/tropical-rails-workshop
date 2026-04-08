class LessonsController < InertiaController
  allow_unauthenticated_access only: %i[index]

  def index
    course = Course.with_lessons.find(params[:course_id])

    lessons = course.lessons
    lessons = case params[:scheduled]
    when "upcoming" then lessons.upcoming
    when "past" then lessons.past
    else lessons
    end
    lessons = lessons.search(params[:search]) if params[:search].present?

    pagy, page_lessons = pagy(lessons, limit: 6)

    render inertia: {
      course: course.as_json(only: %i[id title]).merge(can_edit: Current.user&.id == course.instructor_id),
      lessons: InertiaRails.scroll(pagy) { page_lessons.map { |l| serialize_lesson(l) } },
      filters: {
        scheduled: params[:scheduled],
        search: params[:search]
      }
    }
  end

  def create
    course = Current.user.courses.find(params[:course_id])
    lesson = course.lessons.new(lesson_params)

    precognition!(lesson)
    if lesson.save
      redirect_to course_lessons_path(course), notice: "Lesson created."
    else
      redirect_to course_lessons_path(course), inertia: { errors: lesson.errors.to_hash(true) }
    end
  end

  def destroy
    lesson = Lesson.where(course: Current.user.courses).find(params[:id])
    course_id = lesson.course_id
    lesson.destroy
    redirect_to course_lessons_path(course_id), notice: "Lesson deleted."
  end

  private

  def serialize_lesson(lesson)
    lesson.as_json(
      only: %i[id course_id title description position scheduled_at duration_minutes],
      methods: [ :cover_image_url ]
    )
  end

  def lesson_params
    params.permit(:title, :description, :cover_image, :scheduled_at, :duration_minutes)
  end
end
