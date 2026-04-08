class CoursesController < InertiaController
  allow_unauthenticated_access only: %i[index show]

  before_action :require_instructor, only: %i[new create]

  def index
    courses = Course.includes(:instructor).with_attached_cover_image
    courses = courses.where(category: params[:category]) if params[:category].present?
    courses = courses.search(params[:search]) if params[:search].present?

    pagy, page_courses = pagy(courses, limit: 6)

    Current.user&.favorites&.where(course: page_courses)&.load

    render inertia: {
      courses: InertiaRails.scroll(pagy) { page_courses.map { serialize_course(it) } },
      categories: Course.categories.keys,
      can_create: Current.user&.instructor?,
      filters: {
        category: params[:category],
        search: params[:search]
      }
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
      course: serialize_course(course, include_lessons: true),
      messages: InertiaRails.merge(match_on: "id", prepend: true) {
        scope = course.messages.includes(:user)
        scope = scope.where("id > ?", params[:since_id]) if params[:since_id].present?
        scope.order(id: :desc).limit(50).as_json(
          only: %i[id body created_at],
          include: { user: { only: %i[id name] } }
        )
      },
      stats: InertiaRails.defer {
        {
          enrolled_count: course.enrollments.count,
          lessons_count: course.lessons.count,
          favorites_count: course.favorites.count
        }
      },
      enrolled_students: InertiaRails.optional {
        course.students.as_json(only: %i[id name email])
      }
    }
  end

  def edit
    course = Current.user.courses.find(params[:id])
    instructors = User.instructor.order(:name)

    render inertia: {
      course: serialize_course(course),
      instructors: instructors.as_json(only: %i[id name])
    }
  end

  def create
    course = Current.user.courses.new(**course_params)

    precognition!(course)
    if course.save
      redirect_to course_path(course), notice: "Course created."
    else
      redirect_to new_course_path, inertia: { errors: course.errors.to_hash(true) }, alert: "Course not created."
    end
  end

  def update
    course = Current.user.courses.find(params[:id])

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
    course = Current.user.courses.find(params[:id])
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
      json["can_edit"] = Current.user&.id == course.instructor_id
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

  def require_instructor
    return if Current.user&.instructor?

    redirect_to courses_path, alert: "Only instructors can perform this action."
  end
end
