import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`site_services\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`icon\` text DEFAULT 'video' NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_services_order_idx\` ON \`site_services\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_services_parent_id_idx\` ON \`site_services\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_testimonials\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`quote\` text NOT NULL,
  	\`author_name\` text,
  	\`author_initial\` text,
  	\`rating\` numeric DEFAULT 5,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_testimonials_order_idx\` ON \`site_testimonials\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_testimonials_parent_id_idx\` ON \`site_testimonials\` (\`_parent_id\`);`)
  await db.run(sql`ALTER TABLE \`site\` ADD \`header_cta_label\` text DEFAULT 'Let''s Collaborate';`)
  await db.run(sql`ALTER TABLE \`site\` ADD \`header_cta_href\` text DEFAULT '#contact';`)
  await db.run(sql`ALTER TABLE \`site\` ADD \`hero_eyebrow\` text DEFAULT 'UGC CREATOR';`)
  await db.run(sql`ALTER TABLE \`site\` ADD \`portfolio_heading\` text DEFAULT 'A glimpse of my work';`)
  await db.run(sql`ALTER TABLE \`site\` ADD \`portfolio_link_label\` text DEFAULT 'View more videos';`)
  await db.run(sql`ALTER TABLE \`site\` ADD \`portfolio_link_href\` text DEFAULT '#work';`)
  await db.run(sql`ALTER TABLE \`site\` ADD \`about_greeting\` text DEFAULT 'Hi, I''m Nastya!';`)
  await db.run(sql`ALTER TABLE \`site\` ADD \`about_signoff\` text DEFAULT 'Let''s make something amazing together ♡';`)
  await db.run(sql`ALTER TABLE \`site\` ADD \`services_heading\` text DEFAULT 'What I create for brands';`)
  await db.run(sql`ALTER TABLE \`site\` ADD \`testimonials_heading\` text DEFAULT 'Kind words from brands';`)
  await db.run(sql`ALTER TABLE \`site\` ADD \`contact_background_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`site_contact_background_idx\` ON \`site\` (\`contact_background_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`site_services\`;`)
  await db.run(sql`DROP TABLE \`site_testimonials\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_site\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`site_name\` text NOT NULL,
  	\`tagline\` text,
  	\`headline\` text NOT NULL,
  	\`subheadline\` text,
  	\`media_id\` integer,
  	\`cta_label\` text DEFAULT 'View my work',
  	\`cta_href\` text DEFAULT '#work',
  	\`about_heading\` text DEFAULT 'About',
  	\`about_body\` text,
  	\`about_photo_id\` integer,
  	\`brands_heading\` text DEFAULT 'Brands I have worked with',
  	\`contact_heading\` text DEFAULT 'Get in touch',
  	\`email\` text,
  	\`meta_title\` text,
  	\`meta_description\` text,
  	\`og_image_id\` integer,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`about_photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_site\`("id", "site_name", "tagline", "headline", "subheadline", "media_id", "cta_label", "cta_href", "about_heading", "about_body", "about_photo_id", "brands_heading", "contact_heading", "email", "meta_title", "meta_description", "og_image_id", "updated_at", "created_at") SELECT "id", "site_name", "tagline", "headline", "subheadline", "media_id", "cta_label", "cta_href", "about_heading", "about_body", "about_photo_id", "brands_heading", "contact_heading", "email", "meta_title", "meta_description", "og_image_id", "updated_at", "created_at" FROM \`site\`;`)
  await db.run(sql`DROP TABLE \`site\`;`)
  await db.run(sql`ALTER TABLE \`__new_site\` RENAME TO \`site\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`site_media_idx\` ON \`site\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`site_about_photo_idx\` ON \`site\` (\`about_photo_id\`);`)
  await db.run(sql`CREATE INDEX \`site_og_image_idx\` ON \`site\` (\`og_image_id\`);`)
}
