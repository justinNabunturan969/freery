-- Move id sequences forward when fixed seed ids or imported rows are present.
-- A setup rerun must never rewind a sequence after records have been created
-- or deleted, because PostgreSQL may otherwise hand out an id that was used.

DO $$
DECLARE
  table_name TEXT;
  sequence_name TEXT;
  maximum_id BIGINT;
  sequence_value BIGINT;
  sequence_called BOOLEAN;
  next_value BIGINT;
  required_next BIGINT;
BEGIN
  FOREACH table_name IN ARRAY ARRAY[
    'Station',
    'Ferry',
    'User',
    'GpsLog',
    'PassengerEvent',
    'ActivityLog',
    'GpsReference',
    'ReceiverNetworkCommand'
  ] LOOP
    sequence_name := pg_get_serial_sequence(format('%I', table_name), 'id');
    IF sequence_name IS NULL THEN
      CONTINUE;
    END IF;

    EXECUTE format('SELECT COALESCE(MAX(id), 0)::bigint FROM %I', table_name)
      INTO maximum_id;
    EXECUTE format('SELECT last_value, is_called FROM %s', sequence_name::regclass)
      INTO sequence_value, sequence_called;

    next_value := CASE
      WHEN sequence_called THEN sequence_value + 1
      ELSE sequence_value
    END;
    required_next := GREATEST(next_value, maximum_id + 1);

    IF required_next > next_value THEN
      PERFORM setval(sequence_name::regclass, required_next - 1, TRUE);
    END IF;
  END LOOP;
END;
$$;
