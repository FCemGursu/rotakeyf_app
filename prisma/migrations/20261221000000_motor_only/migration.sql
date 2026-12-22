BEGIN;
DELETE FROM "Category" WHERE "type" = 'cafe';
ALTER TABLE "Category" DROP COLUMN "type";
COMMIT;
