class PIMPage {
  constructor(page) {
    this.page = page;
    this.pimMenu = page.locator('text=PIM');
    this.addEmployeeBtn = page.locator('text=Add');
    this.firstName = page.locator('input[name="firstName"]');
    this.middleName = page.locator('input[name="middleName"]');
    this.lastName = page.locator('input[name="lastName"]');
    this.saveBtn = page.locator('button[type="submit"]');
  }

  async createEmployee(first, middle, last) {
    await this.pimMenu.click();
    await this.addEmployeeBtn.click();
    await this.firstName.fill(first);
    await this.middleName.fill(middle);
    await this.lastName.fill(last);
    await this.saveBtn.click();
  }
}

module.exports = PIMPage;