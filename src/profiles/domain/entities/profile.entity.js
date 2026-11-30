export const UserRole = Object.freeze({
    PARENT: 'Parent',
    DRIVER: 'Driver',
    COMPANY_ADMIN: 'CompanyAdmin',
    CHILDREN_PATH_ADMIN: 'ChildrenPathAdmin'
});

export class Profile {
    constructor({
                    id = null,
                    userId = null,
                    firstName = '',
                    lastName = '',
                    phone = '',
                    photoUrl = '',
                    role = UserRole.PARENT,
                    parentProfile = null,
                    driverProfile = null,
                    companyProfile = null
                } = {}) {
        this.id = id;
        this.userId = userId;
        this.firstName = firstName;
        this.lastName = lastName;
        this.phone = phone;
        this.photoUrl = photoUrl;
        this.role = role;
        this.parentProfile = parentProfile;
        this.driverProfile = driverProfile;
        this.companyProfile = companyProfile;
    }

    get fullName() {
        return `${this.firstName} ${this.lastName}`.trim();
    }

    get initials() {
        return `${this.firstName.charAt(0)}${this.lastName.charAt(0)}`.toUpperCase();
    }
}