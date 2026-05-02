// @ts-check
import { test, expect } from '@playwright/test';

//1 Kunjungi halaman web berikut https://recruitment.apotek-k24.com/
test('success open k-24 recruitment homepage', async ({page}) => {
  await page.goto('https://recruitment.apotek-k24.com/');
  //assert header
  await expect(page.locator("//a/img[@alt='K24']")).toBeVisible();
  await expect(page.locator("//div[contains(@class,'fontHeader')]/a[contains(@href, 'TentangKami')]")).toBeVisible();
  await page.locator("//button/span[text()='Lowongan']").click();
  await expect(page.locator("//div[contains(@class,'fontHeader')]//a[contains(@href, 'Lowongan')]")).toBeVisible();
  await expect(page.locator("//div[contains(@class,'fontHeader')]//a[contains(@href, 'ProsesRekrutmen')]")).toBeVisible();
  await expect(page.locator("//div[contains(@class,'fontHeader')]//div[contains(text(), 'Testimoni')]")).toBeVisible();
  await expect(page.locator("//div[contains(@class,'fontHeader')]//div[contains(text(), 'Agenda')]")).toBeVisible();
  await expect(page.locator("//a[contains(@href, 'masuk')]")).toBeVisible();
  //assert carousel
  await expect(page.locator("//li[@role=\"tabpanel\"]/ancestor::div[@aria-roledescription='carousel']")).toBeVisible();
  //assert body
  await expect(page.getByText('Lowongan Pekerjaan Tersedia')).toBeVisible();
  await expect(page.locator("//div[contains(@class, 'tentang-kami')]")).toBeVisible();
  await expect(page.locator("//div[contains(@class, 'penghargaan')]")).toBeVisible();
  await expect(page.locator("#core-value")).toBeVisible();
  await expect(page.locator("//div[contains(@class, 'keseharian')]")).toBeVisible();
  await expect(page.locator('#testimoni')).toBeVisible();
  await expect(page.locator('#agenda-div')).toBeVisible();
  //assert footer
  await expect(page.locator("//div/img[@alt='K24']")).toBeVisible();
  await expect(page.locator("//div[contains(text(), 'Copyright')]")).toBeVisible();
  await expect(page.locator("//div[contains(text(), 'Social Media')]")).toBeVisible();
});

//2 Daftar lowongan pekerjaan apapun
test('success view lowongan pekerjaan dan detail pekerjaan', async ({ page }) => {
  await page.goto('https://recruitment.apotek-k24.com/');
  //see all
  await page.getByText('LIHAT SEMUA PEKERJAAN').click();
  await expect(page.locator('//span[text()=\'Lowongan Pekerjaan\']')).toBeVisible({timeout: 10000});
  //search
  await page.locator('//input[@placeholder=\'Cari Lowongan\']').fill('Quality Assurance');
  await page.getByText('Cari').click();
  await expect(page.getByText('1 Lowongan Tersedia')).toBeVisible();
  //see detail
  await page.getByText('Lihat Detail').click();
  await expect(page.getByText('Quality Assurance (IT)')).toBeVisible();
  await expect(page.locator('//span[text()=\'Bagikan Lowongan\']')).toBeVisible();
  await expect(page.locator('//div[text()=\'Responsibilities\']')).toBeVisible();
  await expect(page.locator('//div[text()=\'Requirements\']')).toBeVisible();
  await expect(page.getByText('DAFTAR')).toBeVisible();
});

//3 Lakukan registrasi hanya pada halaman Data Diri saja.
test('success registrasi pada halaman data diri', async ({ page }) => {
  await page.goto('https://recruitment.apotek-k24.com/');
  //search job
  await page.locator('//input[@placeholder=\'Cari Lowongan\']').fill('Quality Assurance');
  await page.locator('//button[contains(text(),\'Cari\')]').click();
  await expect(page.getByText('1 Lowongan Tersedia')).toBeVisible();
  await page.getByText('Lihat Detail').click();
  //register
  await page.getByText('DAFTAR').click();
  await expect(page.getByText('Apakah anda pernah melakukan pendaftaran sebelumnya?')).toBeVisible();
  await page.locator('//button[text()=\'Belum\']').click();
  await page.locator('//input[@placeholder=\'Nama Lengkap\']').fill('Stephanie Nadia Carrisa');
  await page.locator('//input[@placeholder=\'Nomor KTP\']').fill(Array.from({ length: 16 }, () => Math.floor(Math.random() * 10)).join(''));
  await page.locator('//input[@placeholder=\'Nomor Telephone/HP\']').fill('081122334455');
  await page.locator('//input[@placeholder=\'Instagram\']').fill('nadiacarrisa');
  await page.locator('//input[@placeholder=\'Nama Panggilan\']').fill('nadia');
  await page.locator('//input[@placeholder=\'Alamat KTP\']').fill('jalan abc nomor 1');
  await page.locator('//input[@placeholder=\'Alamat Email\']').fill(`test_${Math.random().toString(36).substring(2, 10)}@mail.com`);
  await page.locator('//input[@placeholder=\'LinkedIn\']').fill('nadiacarrisa');
  await page.setInputFiles('.upload', 'tests/fixtures/blank.png');
  await page.locator('//button[contains(text(),\'SELANJUTNYA\')]').click();
  await expect(page.locator('//div[contains(text(),\'Pendidikan Terakhir\')]')).toBeVisible();
});