import { pgTable, text, serial, integer } from 'drizzle-orm/pg-core';

export const settings = pgTable('settings', {
  key: text('key').primaryKey(),
  value: text('value'),
});

export const slideshow = pgTable('slideshow', {
  id: serial('id').primaryKey(),
  imageData: text('image_data').notNull(),
  orderIndex: integer('order_index').default(0),
});

export const gallery = pgTable('gallery', {
  id: serial('id').primaryKey(),
  imageData: text('image_data').notNull(),
  orderIndex: integer('order_index').default(0),
});

export const pages = pgTable('pages', {
  id: text('id').primaryKey(),
  content: text('content'),
});

export const rteStudents = pgTable('rte_students', {
  id: serial('id').primaryKey(),
  studentName: text('student_name').notNull(),
  fatherName: text('father_name').notNull(),
  className: text('class_name'),
  year: text('year'),
});

export const studentResults = pgTable('student_results', {
  id: serial('id').primaryKey(),
  studentName: text('student_name').notNull(),
  className: text('class_name'),
  percentage: text('percentage'),
  year: text('year'),
});
