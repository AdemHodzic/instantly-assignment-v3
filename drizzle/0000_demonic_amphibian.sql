CREATE TABLE `emails` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`thread_id` text NOT NULL,
	`subject` text NOT NULL,
	`from` text NOT NULL,
	`to` text NOT NULL,
	`cc` text DEFAULT '[]',
	`bcc` text DEFAULT '[]',
	`content` text,
	`is_read` integer DEFAULT false NOT NULL,
	`is_important` integer DEFAULT false NOT NULL,
	`direction` text DEFAULT 'incoming' NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
