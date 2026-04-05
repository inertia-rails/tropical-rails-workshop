def seed(path, model, find_by:)
  results = YAML.load_file(Rails.root.join("db/seeds/#{path}.yml")).map do |attrs|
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
