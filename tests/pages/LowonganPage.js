class LowonganPage {
    constructor(page) {
        this.page = page;
        //locator
        this.txtJumlahSatuLowongan = page.getByText('1 Lowongan Tersedia');
        this.btnDetail = page.getByText('Lihat Detail');
    }

    async clickBtnDetail(){
        await this.btnDetail.click();
    }
}

module.exports = {LowonganPage};