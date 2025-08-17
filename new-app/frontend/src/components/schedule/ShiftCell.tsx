import React, { useState } from 'react';
import type { ShiftWithAssignments } from '@shared/types';
import { formatTimeRange } from '../../../../shared/src/timeUtils';
import './schedule.css';

interface ShiftCellProps {
  shifts: ShiftWithAssignments[];
  dayId: number;
  periodName: string;
  type: 'area' | 'person' | 'gaps';
  editable: boolean;
  isToday: boolean;
  onShiftClick?: (shiftId: number) => void;
  onAssignmentClick?: (shiftId: number, shiftName: string) => void;
  onAdd?: () => void;
}

export const ShiftCell: React.FC<ShiftCellProps> = ({
  shifts,
  dayId,
  periodName,
  type,
  editable,
  isToday,
  onShiftClick,
  onAssignmentClick,
  onAdd
}) => {
  const [hovering, setHovering] = useState(false);

  return (
    <td 
      className={`shifts ${isToday ? 'today' : ''}`}
      data-testid={`${periodName.toLowerCase()}-${dayId}`}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {/* Render shifts with exact legacy layout */}
      {shifts.map((shift, index) => (
        <div 
          key={shift.id}
          className={`shift ${index > 0 ? 'stacked' : ''}`}
          style={{ marginTop: index > 0 ? '2px' : '0' }}
        >
          {/* Shift name container with time */}
          <div className="shift_name">
            <span className="shift_time_container">
              <a 
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onShiftClick?.(shift.id);
                }}
                title="Edit shift"
              >
                {formatTimeRange(shift.startAtSeconds, shift.endAtSeconds)}
              </a>
            </span>
          </div>

          {/* Assignment display */}
          {shift.assignments.map((assignment) => (
            <React.Fragment key={assignment.id}>
              <span 
                className={`assigned_person ${assignment.star ? 'starred' : ''}`}
                style={{ color: assignment.person?.category?.color || 'inherit' }}
              >
                {/* Star indicator */}
                {assignment.star && (
                  <span className="star_p">*</span>
                )}
                
                {/* Person link */}
                <a 
                  href="#"
                  className="view_person"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onAssignmentClick?.(shift.id, formatTimeRange(shift.startAtSeconds, shift.endAtSeconds));
                  }}
                  title={`View ${assignment.person?.name || assignment.name}`}
                >
                  {assignment.person?.name || assignment.name || 'Unknown'}
                </a>

                {/* Remove button (shown on hover) */}
                {editable && hovering && (
                  <a 
                    href="#"
                    className="a_remove_assignment"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      // TODO: Implement unassign functionality
                    }}
                    title="Unassign"
                    style={{ display: 'inline' }}
                  >
                    ×
                  </a>
                )}
              </span>
              <br />
            </React.Fragment>
          ))}
          
          {/* Empty assignment slots */}
          {Array.from({ length: shift.numPeople - shift.assignments.length }, (_, index) => (
            <React.Fragment key={`unassigned-${index}`}>
              <a 
                href="#"
                className="unassigned"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onAssignmentClick?.(shift.id, formatTimeRange(shift.startAtSeconds, shift.endAtSeconds));
                }}
                title="Assign person"
              >
                ___________
              </a>
              <br />
            </React.Fragment>
          ))}
        </div>
      ))}

      {/* Add shift controls on hover */}
      {editable && hovering && (
        <a
          href="#"
          className="add_shift"
          onClick={(e) => {
            e.preventDefault();
            onAdd?.();
          }}
          title="Add shift"
          style={{
            display: 'block',
            position: 'absolute',
            fontSize: '10pt',
            padding: '3px',
            backgroundColor: '#DDDDDD',
            bottom: '5px',
            right: '5px'
          }}
        >
          +
        </a>
      )}
    </td>
  );
};