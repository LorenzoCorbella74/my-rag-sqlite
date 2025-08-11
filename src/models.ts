export type Metadata = {
    session: string;
    filename: string;
    model: string;
};

export type SearchResult = {
    id: number;
    file_name: string;
    paragraph: string;
    distance: number;
};