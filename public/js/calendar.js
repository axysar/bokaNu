$(document).ready(function () {
  // load assets for filter
  $.getJSON('/api/assets', function (assets) {
    assets.forEach(function (a) {
      $('#assetFilter').append(
        '<option value="' + a._id + '">' + a.icon + ' ' + a.name + '</option>'
      );
    });
  });

  // init fullcalendar
  $('#calendar').fullCalendar({
    defaultView: 'agendaWeek',
    header: {
      left: 'prev,next today',
      center: 'title',
      right: 'month,agendaWeek,agendaDay',
    },
    events: function (start, end, timezone, callback) {
      var assetId = $('#assetFilter').val();
      var url = '/api/bookings';
      if (assetId) {
        url += '?asset=' + assetId;
      }

      $.getJSON(url, function (bookings) {
        var events = bookings.map(function (b) {
          var startDate = moment(b.date).format('YYYY-MM-DD');
          return {
            title: (b.asset ? b.asset.name : 'Unknown') + ' — ' + b.bookedBy,
            start: startDate + 'T' + b.startTime,
            end: moment(startDate + 'T' + b.startTime)
              .add(b.duration, 'minutes')
              .format(),
            color: getColor(b.asset ? b.asset.type : 'other'),
          };
        });
        callback(events);
      });
    },
    slotDuration: '00:30:00',
    allDaySlot: false,
    minTime: '07:00:00',
    maxTime: '20:00:00',
  });

  // refresh when filter changes
  $('#assetFilter').on('change', function () {
    $('#calendar').fullCalendar('refetchEvents');
  });

  function getColor(type) {
    var colors = {
      room: '#4A90D9',
      desk: '#7B68EE',
      equipment: '#FF8C00',
      vehicle: '#2E8B57',
      parking: '#778899',
      other: '#999',
    };
    return colors[type] || colors.other;
  }
});
