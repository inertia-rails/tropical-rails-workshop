def seed(path, model, find_by:)
  results = YAML.load_file(Rails.root.join("db/seeds/#{path}.yml"), permitted_classes: [ Time ]).map do |attrs|
    attrs = yield(attrs) if block_given?
    record = model.find_or_initialize_by(attrs.slice(find_by))
    record.update!(attrs)
    record.previously_new_record? ? :added : :updated
  end
  puts "#{model.name}: #{results.tally.map { |k, v| "#{v} #{k}" }.join(", ")}"
end

seed("users", User, find_by: "email") do |attrs|
  attrs.merge("password" => "password")
end

seed("courses", Course, find_by: "title") do |attrs|
  attrs.merge("instructor" => User.find_by!(email: attrs.delete("instructor_email")))
end

seed("lessons", Lesson, find_by: "title") do |attrs|
  attrs.merge("course" => Course.find_by!(title: attrs.delete("course_title")))
end

# Enroll each student in ~60% of courses (deterministic across runs)
srand(42)
students = User.student.to_a
added = 0
Course.find_each do |course|
  students.each do |student|
    next unless rand < 0.6
    next if Enrollment.exists?(user: student, course: course)

    Enrollment.create!(user: student, course: course)
    added += 1
  end
end
puts "Enrollment: #{added} added"
