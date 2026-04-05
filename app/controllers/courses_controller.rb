class CoursesController < InertiaController
  def index
    courses = Course.includes(:instructor).with_attached_cover_image

    # Preload for favorites
    Current.user&.favorites&.where(course: courses)&.load

    render inertia: {
      courses: courses.map { |course| serialize_course(course) }
    }
  end

  def new
    instructors = User.instructor.order(:name)

    render inertia: {
      instructors: instructors.as_json(only: %i[id name])
    }
  end

  def show
    course = Course.with_lessons.find(params[:id])

    render inertia: {
      course: serialize_course(course, include_lessons: true)
    }
  end

  def edit
    course = Course.find(params[:id])
    instructors = User.instructor.order(:name)

    render inertia: {
      course: serialize_course(course),
      instructors: instructors.as_json(only: %i[id name])
    }
  end

  def create
    course = Course.new(**course_params)

    precognition!(course)
    if course.save
      redirect_to course_path(course), notice: "Course created."
    else
      redirect_to new_course_path, inertia: { errors: course.errors.to_hash(true) }, alert: "Course not created."
    end
  end

  def update
    course = Course.find(params[:id])

    course.cover_image.purge if params[:remove_cover_image] == "1"
    course.assign_attributes(course_params)
    precognition!(course)

    if course.save
      redirect_to course_path(course), notice: "Course updated."
    else
      redirect_to edit_course_path(course), inertia: { errors: course.errors.to_hash(true) }, alert: "Course not updated."
    end
  end

  def destroy
    course = Course.find(params[:id])
    course.destroy

    redirect_to courses_path, notice: "Course deleted."
  end

  private

  def serialize_course(course, include_lessons: false)
    course.as_json(
      only: %i[id title description category level],
      include: { instructor: { only: %i[id name] } },
      methods: [ :cover_image_url ]
    ).tap do |json|
      json["favorited"] = course.favorited_by?(Current.user)
      json["lessons"] = course.lessons.map { |l| serialize_lesson(l) } if include_lessons
    end
  end

  def serialize_lesson(lesson)
    lesson.as_json(
      only: %i[id course_id title description position scheduled_at duration_minutes],
      methods: [ :cover_image_url ]
    )
  end

  def course_params
    params.permit(:title, :description, :category, :level, :cover_image, :instructor_id)
  end
end
