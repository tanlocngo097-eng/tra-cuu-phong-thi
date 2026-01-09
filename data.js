const data = [
  {
    "sbd": "100001",
    "name": "Nguyễn Thanh Xuân",
    "subjects": [
      {"subject":"Toán","room":"P101","date":"2026-06-20","time":"07:30"},
      {"subject":"Văn","room":"P203","date":"2026-06-21","time":"07:30"},
      {"subject":"Anh","room":"P305","date":"2026-06-22","time":"13:30"}
    ]
  },
  {
    "sbd": "100002",
    "name": "Ngô Tấn Lộc",
    "subjects": [
      {"subject":"Toán","room":"P102","date":"2026-06-20","time":"07:30"},
      {"subject":"Hóa","room":"P160","date":"2026-06-22","time":"13:30"}
    ]
  },
  {
    "sbd": "100003",
    "name": "Lê Minh Tuấn",
    "subjects": [
      {"subject":"Toán","room":"P103","date":"2026-06-20","time":"07:30"},
      {"subject":"Văn","room":"P204","date":"2026-06-21","time":"07:30"}
    ]
  },
  {
    "sbd": "100004",
    "name": "Phạm Thị Hạnh",
    "subjects": [
      {"subject":"Toán","room":"P104","date":"2026-06-20","time":"07:30"},
      {"subject":"Anh","room":"P306","date":"2026-06-22","time":"13:30"}
    ]
  },
  {
    "sbd": "100005",
    "name": "Đặng Quốc Bảo",
    "subjects": [
      {"subject":"Toán","room":"P105","date":"2026-06-20","time":"07:30"},
      {"subject":"Văn","room":"P205","date":"2026-06-21","time":"07:30"},
      {"subject":"Anh","room":"P307","date":"2026-06-22","time":"13:30"}
    ]
  },

  {
    "sbd": "100006",
    "name": "Nguyễn Thị Lan",
    "subjects": [
      {"subject":"Toán","room":"P106","date":"2026-06-20","time":"07:30"},
      {"subject":"Văn","room":"P206","date":"2026-06-21","time":"07:30"}
    ]
  },
  {
    "sbd": "100007",
    "name": "Trần Văn Hùng",
    "subjects": [
      {"subject":"Toán","room":"P107","date":"2026-06-20","time":"07:30"},
      {"subject":"Anh","room":"P308","date":"2026-06-22","time":"13:30"}
    ]
  },
  {
    "sbd": "100008",
    "name": "Vũ Thị Mai",
    "subjects": [
      {"subject":"Toán","room":"P108","date":"2026-06-20","time":"07:30"},
      {"subject":"Văn","room":"P207","date":"2026-06-21","time":"07:30"}
    ]
  },
  {
    "sbd": "100009",
    "name": "Hoàng Đức Long",
    "subjects": [
      {"subject":"Toán","room":"P109","date":"2026-06-20","time":"07:30"},
      {"subject":"Anh","room":"P309","date":"2026-06-22","time":"13:30"}
    ]
  },
  {
    "sbd": "100010",
    "name": "Ngô Thị Thu",
    "subjects": [
      {"subject":"Toán","room":"P110","date":"2026-06-20","time":"07:30"},
      {"subject":"Văn","room":"P208","date":"2026-06-21","time":"07:30"}
    ]
  }

  ,
  {
    "sbd": "100011",
    "name": "Nguyễn Văn Minh",
    "subjects": [
      {"subject":"Toán","room":"P111","date":"2026-06-20","time":"07:30"},
      {"subject":"Văn","room":"P209","date":"2026-06-21","time":"07:30"}
    ]
  },
  {
    "sbd": "100012",
    "name": "Trần Thị Hương",
    "subjects": [
      {"subject":"Toán","room":"P112","date":"2026-06-20","time":"07:30"},
      {"subject":"Anh","room":"P310","date":"2026-06-22","time":"13:30"}
    ]
  },
  {
    "sbd": "100013",
    "name": "Lê Quốc Khánh",
    "subjects": [
      {"subject":"Toán","room":"P113","date":"2026-06-20","time":"07:30"},
      {"subject":"Văn","room":"P210","date":"2026-06-21","time":"07:30"},
      {"subject":"Anh","room":"P311","date":"2026-06-22","time":"13:30"}
    ]
  },
  {
    "sbd": "100014",
    "name": "Phạm Thị Ngọc",
    "subjects": [
      {"subject":"Toán","room":"P114","date":"2026-06-20","time":"07:30"},
      {"subject":"Văn","room":"P211","date":"2026-06-21","time":"07:30"}
    ]
  },
  {
    "sbd": "100015",
    "name": "Đỗ Văn Thành",
    "subjects": [
      {"subject":"Toán","room":"P115","date":"2026-06-20","time":"07:30"},
      {"subject":"Anh","room":"P312","date":"2026-06-22","time":"13:30"}
    ]
  },

  {
    "sbd": "100016",
    "name": "Nguyễn Thị Hòa",
    "subjects": [
      {"subject":"Toán","room":"P116","date":"2026-06-20","time":"07:30"},
      {"subject":"Văn","room":"P212","date":"2026-06-21","time":"07:30"}
    ]
  },
  {
    "sbd": "100017",
    "name": "Trần Văn Phúc",
    "subjects": [
      {"subject":"Toán","room":"P117","date":"2026-06-20","time":"07:30"},
      {"subject":"Anh","room":"P313","date":"2026-06-22","time":"13:30"}
    ]
  },
  {
    "sbd": "100018",
    "name": "Lê Thị Mai",
    "subjects": [
      {"subject":"Toán","room":"P118","date":"2026-06-20","time":"07:30"},
      {"subject":"Văn","room":"P213","date":"2026-06-21","time":"07:30"}
    ]
  },
  {
    "sbd": "100019",
    "name": "Phạm Quốc Dũng",
    "subjects": [
      {"subject":"Toán","room":"P119","date":"2026-06-20","time":"07:30"},
      {"subject":"Anh","room":"P314","date":"2026-06-22","time":"13:30"}
    ]
  },
  {
    "sbd": "100020",
    "name": "Ngô Thị Tuyết",
    "subjects": [
      {"subject":"Toán","room":"P120","date":"2026-06-20","time":"07:30"},
      {"subject":"Văn","room":"P214","date":"2026-06-21","time":"07:30"}
    ]
  },

  {
    "sbd": "100021",
    "name": "Nguyễn Văn Phú",
    "subjects": [
      {"subject":"Toán","room":"P121","date":"2026-06-20","time":"07:30"},
      {"subject":"Anh","room":"P315","date":"2026-06-22","time":"13:30"}
    ]
  },
  {
    "sbd": "100022",
    "name": "Trần Thị Thu",
    "subjects": [
      {"subject":"Toán","room":"P122","date":"2026-06-20","time":"07:30"},
      {"subject":"Văn","room":"P215","date":"2026-06-21","time":"07:30"}
    ]
  },
  {
    "sbd": "100023",
    "name": "Lê Văn Nam",
    "subjects": [
      {"subject":"Toán","room":"P123","date":"2026-06-20","time":"07:30"},
      {"subject":"Anh","room":"P316","date":"2026-06-22","time":"13:30"}
    ]
  },
  {
    "sbd": "100024",
    "name": "Phạm Thị Loan",
    "subjects": [
      {"subject":"Toán","room":"P124","date":"2026-06-20","time":"07:30"},
      {"subject":"Văn","room":"P216","date":"2026-06-21","time":"07:30"}
    ]
  },
  {
    "sbd": "100025",
    "name": "Đặng Văn Hòa",
    "subjects": [
      {"subject":"Toán","room":"P125","date":"2026-06-20","time":"07:30"},
      {"subject":"Anh","room":"P317","date":"2026-06-22","time":"13:30"}
    ]
  }
  ,
  {
    "sbd": "100026",
    "name": "Nguyễn Thị Hồng",
    "subjects": [
      {"subject":"Toán","room":"P126","date":"2026-06-20","time":"07:30"},
      {"subject":"Văn","room":"P217","date":"2026-06-21","time":"07:30"}
    ]
  },
  {
    "sbd": "100027",
    "name": "Trần Văn Quang",
    "subjects": [
      {"subject":"Toán","room":"P127","date":"2026-06-20","time":"07:30"},
      {"subject":"Anh","room":"P318","date":"2026-06-22","time":"13:30"}
    ]
  },
  {
    "sbd": "100028",
    "name": "Lê Thị Ngân",
    "subjects": [
      {"subject":"Toán","room":"P128","date":"2026-06-20","time":"07:30"},
      {"subject":"Văn","room":"P218","date":"2026-06-21","time":"07:30"}
    ]
  },
  {
    "sbd": "100029",
    "name": "Phạm Văn Đức",
    "subjects": [
      {"subject":"Toán","room":"P129","date":"2026-06-20","time":"07:30"},
      {"subject":"Anh","room":"P319","date":"2026-06-22","time":"13:30"}
    ]
  },
  {
    "sbd": "100030",
    "name": "Ngô Nguyễn",
    "subjects": [
      {"subject":"Toán","room":"P130","date":"2026-06-20","time":"07:30"},
      {"subject":"Văn","room":"P219","date":"2026-06-21","time":"07:30"}
    ]
  }
];

