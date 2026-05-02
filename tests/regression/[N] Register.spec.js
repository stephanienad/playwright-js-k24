import { test, expect } from '@playwright/test';

//negative scenario
test('[NEGATIVE] gagal registrasi pada halaman data diri', async ({ page }) => {
    await page.goto('https://recruitment.apotek-k24.com/');
    //search job
    await page.locator('//input[@placeholder=\'Cari Lowongan\']').fill('quality assurance (IT)');
    await page.locator('//button[contains(text(),\'Cari\')]').click();
    await expect(page.getByText('1 Lowongan Tersedia')).toBeVisible();
    await page.getByText('Lihat Detail').click();
    //register
    await page.getByText('DAFTAR').click();
    await expect(page.getByText('Apakah anda pernah melakukan pendaftaran sebelumnya?')).toBeVisible();
    await page.locator('//button[text()=\'Belum\']').click();
    //empty form
    await page.waitForLoadState('networkidle');
    await page.locator('//button[contains(text(),\'SELANJUTNYA\')]').click();
    await expect(page.getByText('Kolom Nama Lengkap wajib diisi')).toBeVisible();
    await expect(page.getByText('Kolom Nomor KTP wajib diisi')).toBeVisible();
    await expect(page.getByText('Kolom Nomor Telephone/HP wajib diisi')).toBeVisible();
    await expect(page.getByText('Kolom Instagram wajib diisi')).toBeVisible();
    await expect(page.getByText('Kolom Nama Panggilan wajib diisi')).toBeVisible();
    await expect(page.getByText('Kolom Alamat KTP wajib diisi')).toBeVisible();
    await expect(page.getByText('Kolom Alamat Email wajib diisi')).toBeVisible();
    await expect(page.getByText('Kolom LinkedIn wajib diisi')).toBeVisible();
    await expect(page.getByText('Foto wajib diupload')).toBeVisible();
    //validation wrong format
    await page.locator('//input[@placeholder=\'Nomor KTP\']').fill('.');
    await page.locator('//input[@placeholder=\'Nomor Telephone/HP\']').fill('.');
    await page.locator('//input[@placeholder=\'Alamat Email\']').fill(`test`);
    await page.locator('//button[contains(text(),\'SELANJUTNYA\')]').click();
    await expect(page.locator('//div[contains(text(),\'Nomor KTP\')]/parent::div//div[contains(text(),\'Input harus berupa angka\')]')).toBeVisible();
    await expect(page.locator('//div[contains(text(),\'Nomor Telephone/HP\')]/parent::div//div[contains(text(),\'Input harus berupa angka\')]')).toBeVisible();
    await expect(page.locator('//div[contains(text(),\'Alamat Email\')]/parent::div//div[contains(text(),\'Input harus email\')]')).toBeVisible();
    //validation image
    await page.setInputFiles('.upload', 'tests/fixtures/large-image.jpg');
    await page.locator('//button[contains(text(),\'SELANJUTNYA\')]').click();
    await expect(page.getByText('The foto must not be greater than 1024 kilobytes.')).toBeVisible();
});