CLASS zrap_eml DEFINITION PUBLIC ABSTRACT FINAL.
  PUBLIC SECTION.
    CLASS-METHODS begin
      IMPORTING bdef       TYPE string
                local      TYPE abap_bool DEFAULT abap_false
                privileged TYPE abap_bool DEFAULT abap_false.
    CLASS-METHODS end
      CHANGING mapped   TYPE any OPTIONAL
               failed   TYPE any OPTIONAL
               reported TYPE any OPTIONAL.
    CLASS-METHODS read
      IMPORTING bdef   TYPE string
                entity TYPE string
                fields TYPE string OPTIONAL
                keys   TYPE ANY TABLE
      CHANGING  result TYPE ANY TABLE OPTIONAL.
    CLASS-METHODS read_by_association
      IMPORTING bdef        TYPE string
                entity      TYPE string
                association TYPE string
                fields      TYPE string OPTIONAL
                keys        TYPE ANY TABLE
      CHANGING  result      TYPE ANY TABLE OPTIONAL
                link        TYPE ANY TABLE OPTIONAL.
    CLASS-METHODS modify
      IMPORTING bdef          TYPE string
                entity        TYPE string
                operation     TYPE string
                fields        TYPE string OPTIONAL
                set_fields    TYPE abap_bool DEFAULT abap_false
                auto_fill_cid TYPE abap_bool DEFAULT abap_false
                rows          TYPE ANY TABLE.
    CLASS-METHODS create_by_association
      IMPORTING bdef          TYPE string
                entity        TYPE string
                association   TYPE string
                fields        TYPE string OPTIONAL
                set_fields    TYPE abap_bool DEFAULT abap_false
                auto_fill_cid TYPE abap_bool DEFAULT abap_false
                rows          TYPE ANY TABLE.
    CLASS-METHODS execute
      IMPORTING bdef          TYPE string
                entity        TYPE string
                action        TYPE string
                auto_fill_cid TYPE abap_bool DEFAULT abap_false
                rows          TYPE ANY TABLE
      CHANGING  result        TYPE ANY TABLE OPTIONAL.
    CLASS-METHODS commit
      IMPORTING simulation TYPE abap_bool DEFAULT abap_false.
    CLASS-METHODS commit_response
      IMPORTING bdef     TYPE string
      CHANGING  failed   TYPE any OPTIONAL
                reported TYPE any OPTIONAL.
    CLASS-METHODS rollback.
    CLASS-METHODS message_text
      IMPORTING id          TYPE string
                number      TYPE string
                v1          TYPE string OPTIONAL
                v2          TYPE string OPTIONAL
                v3          TYPE string OPTIONAL
                v4          TYPE string OPTIONAL
      RETURNING VALUE(text) TYPE string.
    "! Text of an exception object: its T100 message (if_t100_message), attributes resolved.
    CLASS-METHODS exception_text
      IMPORTING exception   TYPE REF TO object
      RETURNING VALUE(text) TYPE string.
    CLASS-METHODS uuid
      RETURNING VALUE(uuid) TYPE sysuuid_x16.
    "! INSERT|UPDATE|MODIFY|DELETE dbtab FROM [TABLE] @source MAPPING FROM ENTITY (saver only).
    CLASS-METHODS sql_write
      IMPORTING operation  TYPE string
                table      TYPE string
                rows       TYPE ANY TABLE OPTIONAL
                row        TYPE any OPTIONAL
                indicators TYPE abap_bool DEFAULT abap_false.
    "! An enumerated object converted to text (D102): the name of its constant, upper case.
    CLASS-METHODS enum_text
      IMPORTING value       TYPE simple
                members     TYPE string
      RETURNING VALUE(text) TYPE string.
    "! INSERT|UPDATE|MODIFY|DELETE dbtab FROM [TABLE] @source, without MAPPING FROM ENTITY (saver only, D102).
    CLASS-METHODS sql_write_table
      IMPORTING operation TYPE string
                table     TYPE string
                rows      TYPE ANY TABLE OPTIONAL
                row       TYPE any OPTIONAL.
    "! URL of a destination of the environment (DESTINATION_<NAME>_URL).
    CLASS-METHODS destination
      IMPORTING name       TYPE string
      RETURNING VALUE(url) TYPE string
      RAISING   cx_http_dest_provider_error.
    CLASS-METHODS base64_encode
      IMPORTING text          TYPE string
      RETURNING VALUE(result) TYPE string.
    CLASS-METHODS http_execute
      IMPORTING method           TYPE string
                base             TYPE string
                path             TYPE string OPTIONAL
                query            TYPE string OPTIONAL
                destination      TYPE string OPTIONAL
                headers          TYPE zrap_if_http=>tt_header OPTIONAL
                form             TYPE zrap_if_http=>tt_header OPTIONAL
                body             TYPE string OPTIONAL
                binary           TYPE xstring OPTIONAL
                timeout          TYPE i DEFAULT 0
      EXPORTING status           TYPE i
                reason           TYPE string
                response_headers TYPE zrap_if_http=>tt_header
                response_body    TYPE string
                response_binary  TYPE xstring
      RAISING   cx_web_http_client_error.
    CLASS-METHODS odata_open
      IMPORTING version       TYPE string
                base          TYPE string
                destination   TYPE string OPTIONAL
                root          TYPE string
                csrf          TYPE abap_bool DEFAULT abap_true
      RETURNING VALUE(handle) TYPE string.
    CLASS-METHODS odata_key
      IMPORTING handle           TYPE string
                set              TYPE string
                source           TYPE data
      RETURNING VALUE(predicate) TYPE string
      RAISING   /iwbep/cx_gateway.
    CLASS-METHODS odata_filter
      IMPORTING handle            TYPE string
                set               TYPE string
                property          TYPE string
                range             TYPE ANY TABLE
      RETURNING VALUE(expression) TYPE string
      RAISING   /iwbep/cx_gateway.
    CLASS-METHODS odata_payload
      IMPORTING handle      TYPE string
                set         TYPE string
                source      TYPE data
                properties  TYPE /iwbep/if_cp_runtime_types=>ty_t_property_path OPTIONAL
      RETURNING VALUE(json) TYPE string
      RAISING   /iwbep/cx_gateway.
    CLASS-METHODS odata_request
      IMPORTING handle   TYPE string
                method   TYPE string
                set      TYPE string
                key      TYPE string OPTIONAL
                top      TYPE i DEFAULT -1
                skip     TYPE i DEFAULT 0
                count    TYPE abap_bool DEFAULT abap_false
                no_data  TYPE abap_bool DEFAULT abap_false
                filter   TYPE string OPTIONAL
                select   TYPE string OPTIONAL
                orderby  TYPE string OPTIONAL
                payload  TYPE string OPTIONAL
                if_match TYPE string OPTIONAL
      EXPORTING json     TYPE string
                total    TYPE int8
      RAISING   /iwbep/cx_gateway.
    CLASS-METHODS odata_fill
      IMPORTING handle TYPE string
                set    TYPE string
                json   TYPE string
      CHANGING  target TYPE data
      RAISING   /iwbep/cx_gateway.
    "! /ui2/cl_json and xco_cp_json: mode is a pretty_mode of /ui2/cl_json, or xco.
    CLASS-METHODS json_serialize
      IMPORTING data           TYPE data
                mode           TYPE string OPTIONAL
                compress       TYPE abap_bool DEFAULT abap_false
                numc_as_string TYPE abap_bool DEFAULT abap_false
                ts_as_iso8601  TYPE abap_bool DEFAULT abap_false
                hex_as_base64  TYPE abap_bool DEFAULT abap_true
                format_output  TYPE abap_bool DEFAULT abap_false
                booleans       TYPE abap_bool DEFAULT abap_false
                mappings       TYPE string OPTIONAL
      RETURNING VALUE(json)    TYPE string.
    CLASS-METHODS json_deserialize
      IMPORTING json          TYPE string
                mode          TYPE string OPTIONAL
                hex_as_base64 TYPE abap_bool DEFAULT abap_true
                mappings      TYPE string OPTIONAL
      CHANGING  data          TYPE data.
    CLASS-METHODS json_transform
      IMPORTING json          TYPE string
                kinds         TYPE string
      RETURNING VALUE(result) TYPE string.
    CLASS-METHODS json_quote
      IMPORTING text          TYPE string
      RETURNING VALUE(result) TYPE string.
    CLASS-METHODS codepage_check
      IMPORTING codepage TYPE string.
    CLASS-METHODS codepage_out
      IMPORTING codepage      TYPE string
                source        TYPE string
      RETURNING VALUE(result) TYPE xstring.
    CLASS-METHODS codepage_in
      IMPORTING codepage      TYPE string
                source        TYPE xstring
      RETURNING VALUE(result) TYPE string.
    CLASS-METHODS base64_encode_x
      IMPORTING data          TYPE xstring
      RETURNING VALUE(result) TYPE string.
    CLASS-METHODS base64_decode
      IMPORTING text          TYPE string
      RETURNING VALUE(result) TYPE xstring.
    "! url, url_unescape, html or rtrim.
    CLASS-METHODS text_escape
      IMPORTING format        TYPE string
                text          TYPE string
      RETURNING VALUE(result) TYPE string.
    "! The characters of a field with its trailing blanks.
    CLASS-METHODS chars_raw
      IMPORTING value         TYPE c
      RETURNING VALUE(result) TYPE string.
    CLASS-METHODS char_code
      IMPORTING code          TYPE i
      RETURNING VALUE(result) TYPE string.
    CLASS-METHODS gzip
      IMPORTING operation     TYPE string
                source        TYPE xstring
      RETURNING VALUE(result) TYPE xstring.
    CLASS-METHODS digest
      IMPORTING algorithm     TYPE string
                key           TYPE xstring OPTIONAL
                data          TYPE xstring
      RETURNING VALUE(result) TYPE xstring.
    CLASS-METHODS random_seed
      RETURNING VALUE(seed) TYPE i.
    CLASS-METHODS regex_check
      IMPORTING pattern TYPE string
                flags   TYPE string.
    "! The first match from start: offset -1 when none; submatches as "offset,length …".
    CLASS-METHODS regex_find
      IMPORTING pattern    TYPE string
                flags      TYPE string
                text       TYPE string
                start      TYPE i
      EXPORTING offset     TYPE i
                length     TYPE i
                submatches TYPE string.
    CLASS-METHODS regex_replace
      IMPORTING pattern       TYPE string
                flags         TYPE string
                text          TYPE string
                newtext       TYPE string
                all           TYPE abap_bool DEFAULT abap_false
      EXPORTING count         TYPE i
      RETURNING VALUE(result) TYPE string.
    CLASS-METHODS date_add
      IMPORTING date          TYPE d
                years         TYPE i DEFAULT 0
                months        TYPE i DEFAULT 0
                days          TYPE i DEFAULT 0
      RETURNING VALUE(result) TYPE d.
    CLASS-METHODS moment_add
      IMPORTING moment        TYPE timestamp
                years         TYPE i DEFAULT 0
                months        TYPE i DEFAULT 0
                days          TYPE i DEFAULT 0
                seconds       TYPE i DEFAULT 0
      RETURNING VALUE(result) TYPE timestamp.
    CLASS-METHODS unix_time
      IMPORTING moment        TYPE timestamp
      RETURNING VALUE(result) TYPE int8.
    CLASS-METHODS tstmp_add
      IMPORTING tstmp         TYPE string
                seconds       TYPE string
      RETURNING VALUE(result) TYPE timestampl.
    CLASS-METHODS tstmp_diff
      IMPORTING tstmp1        TYPE string
                tstmp2        TYPE string
      RETURNING VALUE(result) TYPE timestampl.
    CLASS-METHODS tstmp_to_utclong
      IMPORTING tstmp         TYPE string
      RETURNING VALUE(result) TYPE utclong.
    CLASS-METHODS utclong_to_tstmp
      IMPORTING value         TYPE utclong
      RETURNING VALUE(result) TYPE timestampl.
    CLASS-METHODS utclong_read
      IMPORTING text          TYPE string
      RETURNING VALUE(result) TYPE utclong.
    CLASS-METHODS number_get
      IMPORTING object     TYPE string
                subobject  TYPE string OPTIONAL
                interval   TYPE string
                toyear     TYPE string OPTIONAL
                quantity   TYPE i DEFAULT 1
      EXPORTING number     TYPE string
                returncode TYPE c
                returned   TYPE i.
    CLASS-METHODS number_check
      IMPORTING object     TYPE string
                subobject  TYPE string OPTIONAL
                interval   TYPE string
                toyear     TYPE string OPTIONAL
                number     TYPE string
      EXPORTING returncode TYPE c.
    CLASS-METHODS bali_save
      IMPORTING handle      TYPE string
                object      TYPE string
                subobject   TYPE string OPTIONAL
                external_id TYPE string OPTIONAL
                expiry_date TYPE d OPTIONAL
                items       TYPE ANY TABLE.
    CLASS-METHODS bali_query
      IMPORTING handle      TYPE string OPTIONAL
                object      TYPE string OPTIONAL
                subobject   TYPE string OPTIONAL
                external_id TYPE string OPTIONAL
                user        TYPE string OPTIONAL
                start_time  TYPE utclong OPTIONAL
                end_time    TYPE utclong OPTIONAL
                max_count   TYPE i DEFAULT 0
      CHANGING  logs        TYPE ANY TABLE.
    CLASS-METHODS bali_items
      IMPORTING handle TYPE string
      CHANGING  items  TYPE ANY TABLE.
    CLASS-METHODS bali_delete
      IMPORTING handle TYPE string.
    "! RTTS: kind (E S T R), type kind, length (bytes), decimals, absolute name, components of a structure.
    CLASS-METHODS rtti_describe
      IMPORTING data       TYPE any
      EXPORTING kind       TYPE string
                type_kind  TYPE string
                length     TYPE i
                decimals   TYPE i
                name       TYPE string
                components TYPE string.
    CLASS-METHODS class_name
      IMPORTING object      TYPE REF TO object
      RETURNING VALUE(name) TYPE string.
    "! bgPF (D41): saves a process in the LUW; it runs after the commit. Returns its id.
    CLASS-METHODS bgmc_save
      IMPORTING operation  TYPE REF TO object
                name       TYPE string OPTIONAL
                controlled TYPE abap_bool
      RETURNING VALUE(id)  TYPE string.
    CLASS-METHODS bgmc_state
      IMPORTING id           TYPE string
      RETURNING VALUE(state) TYPE string.
    CLASS-METHODS tx_phase
      IMPORTING phase TYPE string.
    "! cl_bcs_mail_message (D41): keeps the mail in the LUW; it is sent after the commit. Returns its id.
    CLASS-METHODS mail_send
      IMPORTING sender     TYPE string OPTIONAL
                reply_to   TYPE string OPTIONAL
                subject    TYPE string OPTIONAL
                recipients TYPE ANY TABLE
                parts      TYPE ANY TABLE
      RETURNING VALUE(id)  TYPE string.
    "! the data and the number of records of the current unmanaged query (D43)
    CLASS-METHODS query_data IMPORTING data TYPE ANY TABLE.
    CLASS-METHODS query_total IMPORTING total TYPE int8.
ENDCLASS.

CLASS zrap_eml IMPLEMENTATION.
  METHOD begin.
  ENDMETHOD.

  METHOD end.
  ENDMETHOD.

  METHOD read.
  ENDMETHOD.

  METHOD read_by_association.
  ENDMETHOD.

  METHOD modify.
  ENDMETHOD.

  METHOD create_by_association.
  ENDMETHOD.

  METHOD execute.
  ENDMETHOD.

  METHOD commit.
  ENDMETHOD.

  METHOD commit_response.
  ENDMETHOD.

  METHOD rollback.
  ENDMETHOD.

  METHOD message_text.
    text = |{ id } { number }|.
  ENDMETHOD.

  METHOD exception_text.
  ENDMETHOD.

  METHOD uuid.
  ENDMETHOD.

  METHOD sql_write.
  ENDMETHOD.

  METHOD sql_write_table.
  ENDMETHOD.

  METHOD enum_text.
  ENDMETHOD.

  METHOD destination.
  ENDMETHOD.

  METHOD base64_encode.
  ENDMETHOD.

  METHOD http_execute.
  ENDMETHOD.

  METHOD odata_open.
  ENDMETHOD.

  METHOD odata_key.
  ENDMETHOD.

  METHOD odata_filter.
  ENDMETHOD.

  METHOD odata_payload.
  ENDMETHOD.

  METHOD odata_request.
  ENDMETHOD.

  METHOD odata_fill.
  ENDMETHOD.

  METHOD json_serialize.
  ENDMETHOD.

  METHOD json_deserialize.
  ENDMETHOD.

  METHOD json_transform.
  ENDMETHOD.

  METHOD json_quote.
  ENDMETHOD.

  METHOD codepage_check.
  ENDMETHOD.

  METHOD codepage_out.
  ENDMETHOD.

  METHOD codepage_in.
  ENDMETHOD.

  METHOD base64_encode_x.
  ENDMETHOD.

  METHOD base64_decode.
  ENDMETHOD.

  METHOD text_escape.
  ENDMETHOD.

  METHOD chars_raw.
  ENDMETHOD.

  METHOD char_code.
  ENDMETHOD.

  METHOD gzip.
  ENDMETHOD.

  METHOD digest.
  ENDMETHOD.

  METHOD random_seed.
  ENDMETHOD.

  METHOD regex_check.
  ENDMETHOD.

  METHOD regex_find.
  ENDMETHOD.

  METHOD regex_replace.
  ENDMETHOD.

  METHOD date_add.
  ENDMETHOD.

  METHOD moment_add.
  ENDMETHOD.

  METHOD unix_time.
  ENDMETHOD.

  METHOD tstmp_add.
  ENDMETHOD.

  METHOD tstmp_diff.
  ENDMETHOD.

  METHOD tstmp_to_utclong.
  ENDMETHOD.

  METHOD utclong_to_tstmp.
  ENDMETHOD.

  METHOD utclong_read.
  ENDMETHOD.

  METHOD number_get.
  ENDMETHOD.

  METHOD number_check.
  ENDMETHOD.

  METHOD bali_save.
  ENDMETHOD.

  METHOD bali_query.
  ENDMETHOD.

  METHOD bali_items.
  ENDMETHOD.

  METHOD bali_delete.
  ENDMETHOD.

  METHOD rtti_describe.
  ENDMETHOD.

  METHOD class_name.
  ENDMETHOD.

  METHOD bgmc_save.
  ENDMETHOD.

  METHOD bgmc_state.
  ENDMETHOD.

  METHOD tx_phase.
  ENDMETHOD.

  METHOD mail_send.
  ENDMETHOD.

  METHOD query_data.
  ENDMETHOD.

  METHOD query_total.
  ENDMETHOD.
ENDCLASS.
