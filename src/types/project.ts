export interface ProjectLink {
	label: string;
	href: string;
	external?: boolean;
}

export interface ProjectCover {
	src: string;
	alt: string;
	width: number;
	height: number;
}

export interface Project {
	title: string;
	summary: string;
	category?: string;
	tags?: string[];
	year?: string | number;
	status?: string;
	cover?: ProjectCover;
	coverLabel?: string;
	links?: ProjectLink[];
}
