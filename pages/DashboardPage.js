class DashboardPage {
  constructor(page) {
    this.page = page;
    this.userDropdown = page.locator('.oxd-userdropdown-tab');
    this.logoutBtn = page.locator('text=Logout');
  }

  async logout() {
    await this.userDropdown.click();
    await this.logoutBtn.click();
  }
}

module.exports = DashboardPage;