class EmployeeListPage {
  constructor(page) {
    this.page = page;
    this.pimMenu = page.locator('text=PIM');
    this.employeeNameSearch = page.locator('input[placeholder="Type for hints..."]');
    this.searchBtn = page.locator('button:has-text("Search")');
  }

  async searchEmployee(name) {
    await this.pimMenu.click();
    await this.employeeNameSearch.fill(name);
    await this.searchBtn.click();
  }
}

module.exports = EmployeeListPage;