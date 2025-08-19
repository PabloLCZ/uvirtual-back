import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../user/domain/user.entity';

@Entity('student_profiles')
export class StudentProfile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User, { eager: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ type: 'varchar', length: 50 })
  cu: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  high_school: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  high_school_diploma_url: string;

  @Column({ type: 'date', nullable: true })
  degree_date: Date;

  @Column({ type: 'date', nullable: true })
  entry_date: Date;

  @Column({ type: 'int', nullable: true })
  semester: number;

  @Column({ type: 'text', array: true, nullable: true })
  program_ids: string[];

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deleted_at: Date;

  constructor(partial?: Partial<StudentProfile>) {
    Object.assign(this, partial);
  }
}
