export interface Project {
  project_uuid: string;

  project_name: string;
  address: string;
  project_type: string;
  scope_of_work: string;

  hard_costs: number;
  soft_costs: number;

  permit_numbers: string[];

  contract_type: string;

  start_date: string;
  milestones_title: string;
  milestone_description: string;

  milestone_start_date: string;
  milestone_end_date: string;

  completion_date: string;
  final_occupancy_date: string;

  owner_uuid: string;

  currency: string;
  project_status: string;

  created_at: string;
  updated_at: string;
}