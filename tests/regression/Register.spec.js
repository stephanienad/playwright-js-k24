import { test, expect } from '@playwright/test';
const {HomePage} = require('../pages/HomePage');
const {LowonganPage} = require('../pages/LowonganPage');
const {LowonganDetailPage} = require('../pages/LowonganDetailPage');
const {RegistrationPage} = require('../pages/RegistrationPage');
const {generateKTP, generateEmail} = require('../utils/Random');

test('success registrasi pada halaman data diri', async ({ page }) => {
  const homePage = new HomePage(page);
  const lowonganPage = new LowonganPage(page);
  const lowonganDetailPage = new LowonganDetailPage(page);
  const registrationPage = new RegistrationPage(page);

  await page.goto('https://recruitment.apotek-k24.com/');
  //search job
  await homePage.inputFieldLowongan('quality assurance (IT)');
  await homePage.clickBtnCari();
  await expect(lowonganPage.txtJumlahSatuLowongan).toBeVisible();
  await lowonganPage.clickBtnDetail();
  //register
  await lowonganDetailPage.clickBtnDaftar();
  await expect(lowonganDetailPage.txtAlertPendaftaran).toBeVisible();
  await lowonganDetailPage.clickBtnBelumAlertPendaftaran();
  await registrationPage.inputFieldNamaLengkap('Stephanie Nadia Carrisa');
  await registrationPage.inputFieldKTP(generateKTP());
  await registrationPage.inputFieldNomorHp('081122334455');
  await registrationPage.inputFieldInstagram('nadiacarrisa');
  await registrationPage.inputFieldNamaPanggilan('nadia');
  await registrationPage.inputFieldAlamatKTP('jalan abc nomor 1');
  await registrationPage.inputFieldAlamatEmail(generateEmail());
  await registrationPage.inputFieldLinkedIn('nadiacarrisa');
  await registrationPage.uploadImgPassPhoto('tests/fixtures/blank.png');
  await registrationPage.clickBtnSelanjutnya();
  await expect(registrationPage.txtPendidikanTerakhir).toBeVisible();
});