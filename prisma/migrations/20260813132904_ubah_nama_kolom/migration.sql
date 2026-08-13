/*
  Warnings:

  - You are about to drop the column `mata_kuliahId` on the `nilai` table. All the data in the column will be lost.
  - You are about to drop the `mata_kuliah` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `nilai` DROP FOREIGN KEY `Nilai_mata_kuliahId_fkey`;

-- DropIndex
DROP INDEX `Nilai_mata_kuliahId_fkey` ON `nilai`;

-- AlterTable
ALTER TABLE `nilai` DROP COLUMN `mata_kuliahId`,
    ADD COLUMN `mataKuliahId` INTEGER NULL;

-- DropTable
DROP TABLE `mata_kuliah`;

-- CreateTable
CREATE TABLE `MataKuliah` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nama` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Nilai` ADD CONSTRAINT `Nilai_mataKuliahId_fkey` FOREIGN KEY (`mataKuliahId`) REFERENCES `MataKuliah`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
