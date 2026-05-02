class HomePage {
    constructor(page) {
        this.page = page;
        //locator
        this.fieldLowongan = page.locator('//input[@placeholder=\'Cari Lowongan\']');
        this.btnCari = page.locator('//button[contains(text(),\'Cari\')]');
    }

    async inputFieldLowongan(job){
        await this.fieldLowongan.fill(job);
    }

    async clickBtnCari(){
        await this.btnCari.click();
    }
}

module.exports = {HomePage};