// Core entity types for Organization Master Management

export interface AuditFields {
  createdBy: string;
  createdOn: string;
  lastModifiedBy: string;
  lastModifiedOn: string;
}

export type Status = 'Active' | 'Inactive' | 'Pending Approval' | 'Archived';

export interface Organization extends AuditFields {
  id: string;
  organizationName: string;
  legalName: string;
  organizationCode: string;
  organizationType: 'Private' | 'Public' | 'Government' | 'NPO' | 'Joint Venture';
  parentOrganization?: string;
  countryId: string;
  stateId: string;
  cityId: string;
  addressLine1: string;
  addressLine2?: string;
  zipCode: string;
  region: string;
  timezone: string;
  language: string;
  currency: string;
  taxIds: {
    gst?: string;
    vat?: string;
    pan?: string;
    ein?: string;
  };
  industry: string;
  sector: string;
  financialYearStart: string;
  financialYearEnd: string;
  contactPerson: {
    name: string;
    email: string;
    phone: string;
  };
  website: string;
  enabledModules: string[];
  status: Status;
  logoUrl?: string;
  documents: Document[];
}

export interface ProfitCenter extends AuditFields {
  id: string;
  profitCenterName: string;
  code: string;
  organizationId: string;
  parentProfitCenterId?: string;
  countryId: string;
  region: string;
  functionalCurrency: string;
  businessUnitId?: string;
  headOwnerId: string;
  costingMethod: 'Standard' | 'Actual' | 'ABC';
  startDate: string;
  endDate?: string;
  reportingHierarchy: string;
  tags: string[];
  glSegmentMapping?: string;
  description?: string;
  status: Status;
}

export interface CostCenter extends AuditFields {
  id: string;
  costCenterName: string;
  code: string;
  profitCenterId: string;
  organizationId: string;
  departmentId?: string;
  function: string;
  businessUnitId?: string;
  budgetAllocation: number;
  startDate: string;
  endDate?: string;
  costCategory: 'Fixed' | 'Variable' | 'CAPEX' | 'OPEX';
  responsiblePersonId: string;
  parentCostCenterId?: string;
  projectId?: string;
  grantId?: string;
  activityId?: string;
  expenseRules?: string;
  documents: Document[];
  status: Status;
}

export interface Department extends AuditFields {
  id: string;
  departmentName: string;
  code: string;
  headId: string;
  locationId?: string;
  function: string;
  description?: string;
  status: Status;
}

export interface Designation extends AuditFields {
  id: string;
  jobTitle: string;
  code: string;
  gradeLevel: string;
  function: string;
  departmentId?: string;
  description?: string;
  status: Status;
}

export interface BusinessUnit extends AuditFields {
  id: string;
  businessUnitName: string;
  code: string;
  parentOrganizationId: string;
  headId: string;
  region: string;
  status: Status;
}

export interface Location extends AuditFields {
  id: string;
  locationName: string;
  code: string;
  address: string;
  cityId: string;
  stateId: string;
  countryId: string;
  timezone: string;
  currency: string;
  status: Status;
}

export interface Country extends AuditFields {
  id: string;
  countryName: string;
  countryCode: string;
  isoAlpha2: string;
  isoAlpha3: string;
  currency: string;
  timezone: string;
  taxIdentifierType: string;
  defaultLanguage: string;
  region?: string;
  status: Status;
}

export interface State extends AuditFields {
  id: string;
  stateName: string;
  stateCode: string;
  countryId: string;
  region?: string;
  taxCode?: string;
  zoneId?: string;
  status: Status;
}

export interface City extends AuditFields {
  id: string;
  cityName: string;
  cityCode?: string;
  stateId: string;
  countryId: string;
  postalCode?: string;
  timezone?: string;
  status: Status;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  url: string;
  uploadedBy: string;
  uploadedOn: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}
