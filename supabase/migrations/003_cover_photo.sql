-- Task 6 · cover photo column — wizard uploads a couple photo to the
-- saathphere-photos bucket and stores the public URL here. Both the invite
-- cover and the planner home card read this field.
ALTER TABLE weddings
  ADD COLUMN cover_photo_url TEXT;
