export interface Settings {
  email: string;
  phone: string;
  address: string;
  logo: string;
}

export interface Pages {
  rte: string;
  result: string;
}

export interface ImageRecord {
  id: number;
  image_data: string;
  order_index: number;
}

export interface RteStudent {
  id: number;
  student_name: string;
  father_name: string;
  class_name: string;
  year: string;
}

export interface StudentResult {
  id: number;
  student_name: string;
  class_name: string;
  percentage: string;
  year: string;
}

export interface AppData {
  settings: Settings;
  pages: Pages;
  slideshow: ImageRecord[];
  gallery: ImageRecord[];
  rte_students: RteStudent[];
  student_results: StudentResult[];
}
