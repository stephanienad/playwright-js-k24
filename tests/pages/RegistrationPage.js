class RegistrationPage{
    constructor(page) {
        this.page = page;
        //locator
        this.fieldNamaLengkap = page.locator('//input[@placeholder=\'Nama Lengkap\']');
        this.fieldKTP = page.locator('//input[@placeholder=\'Nomor KTP\']');
        this.fieldNomorHp = page.locator('//input[@placeholder=\'Nomor Telephone/HP\']');
        this.fieldInstagram = page.locator('//input[@placeholder=\'Instagram\']');
        this.fieldNamaPanggilan = page.locator('//input[@placeholder=\'Nama Panggilan\']');
        this.fieldAlamatKTP = page.locator('//input[@placeholder=\'Alamat KTP\']');
        this.fieldAlamatEmail = page.locator('//input[@placeholder=\'Alamat Email\']');
        this.fieldLinkedIn = page.locator('//input[@placeholder=\'LinkedIn\']');
        this.imgPassPhoto = page.locator('.upload');
        this.btnSelanjutnya = page.locator('//button[contains(text(),\'SELANJUTNYA\')]');
        this.txtPendidikanTerakhir = page.locator('//div[contains(text(),\'Pendidikan Terakhir\')]')
    }

    async inputFieldNamaLengkap(nama) {
        await this.fieldNamaLengkap.fill(nama);
    }

    async inputFieldKTP(ktp){
        await this.fieldKTP.fill(ktp);
    }

    async inputFieldNomorHp(nomorHp){
        await this.fieldNomorHp.fill(nomorHp);
    }

    async inputFieldInstagram(instagram){
        await this.fieldInstagram.fill(instagram);
    }

    async inputFieldNamaPanggilan(namaPanggilan){
        await this.fieldNamaPanggilan.fill(namaPanggilan);
    }

    async inputFieldAlamatKTP(alamatKTP){
        await this.fieldAlamatKTP.fill(alamatKTP);
    }

    async inputFieldAlamatEmail(alamatEmail){
        await this.fieldAlamatEmail.fill(alamatEmail);
    }

    async inputFieldLinkedIn(linkedIn){
        await this.fieldLinkedIn.fill(linkedIn);
    }

    async uploadImgPassPhoto(path){
        await this.imgPassPhoto.setInputFiles(path);
    }

    async clickBtnSelanjutnya() {
        await this.btnSelanjutnya.click();
    }
}

module.exports = {RegistrationPage};