// Application-owned schema types for queries while the generated database types are empty.
// Keep these definitions aligned with the project's Supabase migrations.
type Relationship = {
  foreignKeyName: string
  columns: string[]
  isOneToOne: boolean
  referencedRelation: string
  referencedColumns: string[]
}

type AppTable<Row, Insert, Relations extends Relationship[] = []> = {
  Row: Row
  Insert: Insert
  Update: Partial<Row>
  Relationships: Relations
}

type ForeignKey<
  Name extends string,
  Column extends string,
  Target extends string,
> = {
  foreignKeyName: Name
  columns: [Column]
  isOneToOne: false
  referencedRelation: Target
  referencedColumns: ['id']
}

export type AppDatabase = {
  __InternalSupabase: {
    PostgrestVersion: '17.1'
  }
  public: {
    Tables: {
      books: AppTable<
        {
          id: string
          title: string
          author: string
          genre: string | null
          description: string | null
          cover_url: string | null
          isbn: string | null
          available_copies: number
          total_copies: number
          price_per_day: number
          created_at: string
          updated_at: string
        },
        {
          id?: string
          title: string
          author: string
          genre?: string | null
          description?: string | null
          cover_url?: string | null
          isbn?: string | null
          available_copies?: number
          total_copies?: number
          price_per_day?: number
          created_at?: string
          updated_at?: string
        }
      >
      listed_books: AppTable<
        {
          id: string
          user_id: string
          title: string
          author: string
          genre: string | null
          description: string | null
          cover_url: string | null
          isbn: string | null
          condition: string
          publication_year: number | null
          price_per_day: number
          max_rental_duration: number | null
          is_available: boolean
          created_at: string
          updated_at: string
        },
        {
          id?: string
          user_id: string
          title: string
          author: string
          genre?: string | null
          description?: string | null
          cover_url?: string | null
          isbn?: string | null
          condition?: string
          publication_year?: number | null
          price_per_day?: number
          max_rental_duration?: number | null
          is_available?: boolean
          created_at?: string
          updated_at?: string
        }
      >
      rental_requests: AppTable<
        {
          id: string
          requester_id: string
          book_id: string
          owner_id: string
          requested_start_date: string
          requested_end_date: string
          message: string | null
          status: string
          total_cost: number
          created_at: string
          updated_at: string
        },
        {
          id?: string
          requester_id: string
          book_id: string
          owner_id: string
          requested_start_date: string
          requested_end_date: string
          message?: string | null
          status?: string
          total_cost?: number
          created_at?: string
          updated_at?: string
        },
        [ForeignKey<'rental_requests_book_id_fkey', 'book_id', 'listed_books'>]
      >
      rentals: AppTable<
        {
          id: string
          user_id: string
          book_id: string | null
          rental_date: string
          due_date: string
          return_date: string | null
          status: string
          total_cost: number
          created_at: string
          updated_at: string
          listed_book_id: string | null
          rental_request_id: string | null
        },
        {
          id?: string
          user_id: string
          book_id?: string | null
          rental_date?: string
          due_date: string
          return_date?: string | null
          status?: string
          total_cost?: number
          created_at?: string
          updated_at?: string
          listed_book_id?: string | null
          rental_request_id?: string | null
        },
        [
          ForeignKey<'rentals_book_id_fkey', 'book_id', 'books'>,
          ForeignKey<'rentals_listed_book_id_fkey', 'listed_book_id', 'listed_books'>,
          ForeignKey<'rentals_rental_request_id_fkey', 'rental_request_id', 'rental_requests'>,
        ]
      >
    }
    Views: Record<never, never>
    Functions: Record<never, never>
    Enums: Record<never, never>
    CompositeTypes: Record<never, never>
  }
}