class LowonganDetailPage{
    constructor(page) {
        this.page = page;
        //locator
        this.btnDaftar = page.getByText('DAFTAR');
        this.txtAlertPendaftaran = page.getByText('Apakah anda pernah melakukan pendaftaran sebelumnya?');
        this.btnBelumAlertPendaftaran = page.locator('//button[text()=\'Belum\']');
    }

    async clickBtnDaftar() {
        await this.btnDaftar.click();
    }

    async clickBtnBelumAlertPendaftaran() {
        await this.btnBelumAlertPendaftaran.click();
    }
}

module.exports = {LowonganDetailPage};