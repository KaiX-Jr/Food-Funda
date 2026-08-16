import { relations } from 'drizzle-orm';
import { boolean, doublePrecision, integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

// Users table storing user accounts
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Auth UID or generated ID
  email: text('email').notNull(),
  name: text('name'),
  role: text('role').default('kitchen_staff'),
  loginCount: integer('login_count').default(1),
  lastLoginAt: timestamp('last_login_at').defaultNow(),
  createdAt: timestamp('created_at').defaultNow(),
});

// User Logins Session History table
export const userLogins = pgTable('user_logins', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  email: text('email').notNull(),
  role: text('role').notNull(),
  userAgent: text('user_agent'),
  ipAddress: text('ip_address'),
  loggedInAt: timestamp('logged_in_at').defaultNow(),
});

// Community surplus food listings table
export const surplusListings = pgTable('surplus_listings', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  description: text('description').notNull(),
  quantity: text('quantity').notNull(),
  expiry: text('expiry').notNull(),
  address: text('address').notNull(),
  photoUrl: text('photo_url'),
  status: text('status').default('available'), // available, rescued, expired
  createdAt: timestamp('created_at').defaultNow(),
});

// Partner NGOs table
export const ngos = pgTable('ngos', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  distance: text('distance').notNull(),
  capacity: text('capacity').notNull(),
  mealsRescued: integer('meals_rescued').default(0),
  verified: boolean('verified').default(true),
  createdAt: timestamp('created_at').defaultNow(),
});

// Image Processing & ML Training Logs table
export const imageProcessingLogs = pgTable('image_processing_logs', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  imageUrl: text('image_url').notNull(), // Image URL or Base64 data
  scanType: text('scan_type').notNull(), // 'prep' or 'waste'
  detectedItem: text('detected_item').notNull(),
  detectedWeight: text('detected_weight').notNull(),
  foodCategory: text('food_category'),
  recommendation: text('recommendation'),
  wasteLevel: text('waste_level').default('Nominal'), // 'Nominal', 'Moderate', 'High'
  confidenceScore: doublePrecision('confidence_score').default(0.95),
  predictedSurplusPercent: integer('predicted_surplus_percent').default(15),
  mlModelUsed: text('ml_model_used').default('Gemini 2.5 Flash + Vision Transformer'),
  isMlTrainingSample: boolean('is_ml_training_sample').default(true),
  createdAt: timestamp('created_at').defaultNow(),
});

// User relations
export const usersRelations = relations(users, ({ many }) => ({
  surplusListings: many(surplusListings),
  logins: many(userLogins),
  imageLogs: many(imageProcessingLogs),
}));

export const userLoginsRelations = relations(userLogins, ({ one }) => ({
  user: one(users, {
    fields: [userLogins.userId],
    references: [users.id],
  }),
}));

export const imageProcessingLogsRelations = relations(imageProcessingLogs, ({ one }) => ({
  user: one(users, {
    fields: [imageProcessingLogs.userId],
    references: [users.id],
  }),
}));

// Surplus listings relations
export const surplusListingsRelations = relations(surplusListings, ({ one }) => ({
  author: one(users, {
    fields: [surplusListings.userId],
    references: [users.id],
  }),
}));

