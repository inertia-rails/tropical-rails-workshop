class CreateLessons < ActiveRecord::Migration[8.1]
  def change
    create_table :lessons do |t|
      t.string :title, null: false
      t.text :description, null: false
      t.integer :position, null: false
      t.datetime :scheduled_at
      t.integer :duration_minutes, null: false
      t.references :course, null: false, foreign_key: true

      t.timestamps
    end
  end
end
