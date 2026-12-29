/* Placeholder content. Replace these objects with your own records.
   Sample entries are layout only. They are not real credentials.
   A project can use a legacy image string, or an images array containing
   strings or { src: "...", alt: "..." } objects. The card uses the first
   image and the dialog shows every image. */
(function () {
  var projects = [
    {
      id: "ev",
      title: "Electric Vehicle",
      kind: "physical",
      category: "Electrical Engineering",
      summary: "Designed and developed an electric vehicle for Science Olympiad, using microcontroller programming, motor control, and mechanical design to meet precise movement and competition requirements.",
      tools: [
        "Arduino",
        "C++",
        "Electronics",
        "Circuit Design",
        "Breadboarding"
      ],
      layout: "feature",
      images: [
        {
          src: "assets/images/vehicle.jpg",
          alt: "Science Olympiad electric vehicle project"
        },
        {
          src: "assets/images/ev.svg",
          alt: "Electric vehicle circuit diagram"
        }
      ],
      alt: "Science Olympiad electric vehicle engineering project",
      technicalSpecifications: {
        listTitle: "Materials",
        items: [
          "Arduino Nano microcontroller",
          "6V HPCB N20 DC Motor with Magnetic Rotary Encoder",
          "6V HPCB N20 DC Motor",
          "Pololu DRV8833 Motor Controller",
          "Pololu S7V8F5 5V Regulator",
          "4 AA Alkaline Batteries",
          "Solderless Breadboard"
        ],
        parameters: [
          { parameter: "Vehicle Length", value: "N cm" },
          { parameter: "Vehicle Width", value: "N cm" },
          { parameter: "Motor Gear Ratio", value: "100:1" },
          { parameter: "Motor Max RPM", value: "330" },
          { parameter: "Wheel Diameter", value: "7.4 cm" },
          { parameter: "Bottle Pusher Max Width", value: "11 cm" }
        ]
      },
      sections: [
        {
          heading: "Goals",
          body: "Develop a reliable and programmable vehicle that pushes a water bottle a specific distance beyond a designated line, and reverses to stop near a target point all within a target time. Prioritize repeatable performance and follow Science Olympiad competition rules."
        },
        {
          heading: "Design",
          body: "Planned a compact vehicle architecture around an Arduino Nano microcontroller, 2 N20 DC motors, a DRV8833 motor driver, and a four-cell AA battery holder. Account for competition restrictions: vehicle size must not exceed 80 cm x 35 cm and the vehicle must be powered by a maximum of 8 AA batteries."
        },
        {
          heading: "Challenges",
          body: "1 N20 DC motor was not strong enough to move the vehicle while pushing the water bottle. The fix was to buy 2 motors that sacrificed speed for torque, allowing the vehicle to move.\n\nInsufficient power output to motors with DRV8874 motor controller. The fix was to switch the motor controller to DRV8833.\n\nEncoder Pulses Per Revolution count stayed at 0 instead of counting up or down when the motor turned. The problem was a cold joint between the encoder wire and the Arduino Nano."
        },
        {
          heading: "Testing and results",
          body: "None yet."
        },
        {
          heading: "Future improvements",
          body: "Increase motor speed without sacrificing torque by using a larger motor than an N20. Improve encoder accuracy through increased testing and calibration."
        }
      ]
    },
    {
      id: "orbit-sketch",
      title: "Orbit Sketch",
      kind: "digital",
      category: "Programming",
      summary: "A small model of a body moving under a central pull, drawn on a coordinate plane.",
      tools: ["Python", "Numerical steps"],
      layout: "portrait",
      image: "assets/images/orbit-sketch.svg",
      alt: "Technical plate of an ellipse, a focus, and a moving body on a dark field.",
      links: [{ label: "Repository sample", href: "https://example.com" },{ label: "Live Demonstration", href: "https://example.com" }],
      technicalSpecifications: {
        listTitle: "Tech Stack",
        items: [
          "Python",
          "Canvas drawing",
          "Numerical integration",
          "Python lists"
        ]
      },
      sections: [
        {
          heading: "Goals",
          body: "Develop a reliable and programmable vehicle that pushes a water bottle a specific distance beyond a designated line, and reverses to stop near a target point. Prioritize repeatable performance and follow Science Olympiad competition rules."
        },
        {
          heading: "Design",
          body: "Planned a compact vehicle architecture around an Arduino Nano microcontroller, 2 N20 DC motors, a DRV8833 motor driver, and a four-cell AA battery holder. Designed the electrical system to provide controlled motor operation while accounting for mechanical stability, component compatibility, and competition restrictions."
        },
        {
          heading: "Challenges",
          body: "Long notes pushed the actions off small screens. The fix was to keep the filter row sticky only inside the list, not over the whole page, so the latest entry stayed reachable."
        },
        {
          heading: "Testing and results",
          body: "Sample checks covered an empty list, a long note, and a keyboard-only pass through the filter. The useful result was being able to find the last change without scrolling past every photo."
        },
        {
          heading: "Future improvements",
          body: "Add a way to attach one photo per entry, and export the notes as a single file you can hand to someone else."
        }
      ]
    },
    {
      id: "parts-log",
      title: "Parts Log",
      kind: "digital",
      category: "Software",
      summary: "A bill of materials for a small robot, with quantity, source, and what the part is for.",
      tools: ["Python", "CSV"],
      layout: "portrait",
      image: "assets/images/parts-log.svg",
      alt: "Technical plate of a bill of materials table with a few filled rows.",
      links: [{ label: "Repository sample", href: "https://example.com" }],
      technicalSpecifications: {
        listTitle: "Tech Stack",
        items: [
          "Python",
          "CSV",
          "Terminal interface"
        ]
      },
      sections: [
        {
          heading: "Goals",
          body: "Develop a reliable and programmable vehicle that pushes a water bottle a specific distance beyond a designated line, and reverses to stop near a target point. Prioritize repeatable performance and follow Science Olympiad competition rules."
        },
        {
          heading: "Design",
          body: "Planned a compact vehicle architecture around an Arduino Nano microcontroller, 2 N20 DC motors, a DRV8833 motor driver, and a four-cell AA battery holder. Designed the electrical system to provide controlled motor operation while accounting for mechanical stability, component compatibility, and competition restrictions."
        },
        {
          heading: "Challenges",
          body: "Long notes pushed the actions off small screens. The fix was to keep the filter row sticky only inside the list, not over the whole page, so the latest entry stayed reachable."
        },
        {
          heading: "Testing and results",
          body: "Sample checks covered an empty list, a long note, and a keyboard-only pass through the filter. The useful result was being able to find the last change without scrolling past every photo."
        },
        {
          heading: "Future improvements",
          body: "Add a way to attach one photo per entry, and export the notes as a single file you can hand to someone else."
        }
      ]
    },
    {
      id: "line-rover",
      title: "Line Rover",
      kind: "physical",
      category: "Robotics",
      summary: "A two-wheel rover that follows a dark line using a pair of reflectance sensors.",
      tools: ["Microcontroller", "IR sensors", "3D-printed chassis"],
      layout: "wide",
      image: "assets/images/line-rover.svg",
      alt: "Top-view technical plate of a small rover with two wheels and a front sensor pair.",
      links: [{ label: "Build notes sample", href: "https://example.com" }],
      technicalSpecifications: {
        listTitle: "Materials",
        items: [
          "3D-printed chassis",
          "2 geared motors",
          "Caster",
          "2 IR reflectance sensors",
          "Small microcontroller",
          "Battery"
        ],
        parameters: [
          { parameter: "Sensors", value: "2 IR reflectance sensors" },
          { parameter: "Drive", value: "2 geared motors" },
          { parameter: "Steering", value: "Differential wheel speed" },
          { parameter: "Chassis", value: "3D printed" }
        ]
      },
      sections: [
        {
          heading: "Problem",
          body: "The rover had to stay on a taped line through a gentle curve without a camera or a pre-planned path."
        },
        {
          heading: "Goals",
          body: "Correct a drift within the width of the tape, and stop when both sensors lose the line instead of driving off the table."
        },
        {
          heading: "Design and planning",
          body: "Two driven wheels and a skid point keep the steering simple: slow the wheel on the side that sees the line. The sensor pair sits ahead of the axle so the turn starts before the body has left the tape."
        },
        {
          heading: "Components and materials",
          body: "Sample list: a printed chassis, two geared motors, a caster, two reflectance sensors, a small microcontroller, and a battery held low so the rover does not tip in a turn."
        },
        {
          heading: "Design iterations",
          body: "The first sensor height read the table as well as the tape. Raising the sensors and adding a short shade around each one made the two readings distinct. A later pass slowed the inside wheel instead of stopping it, which kept the motion from jerking."
        },
        {
          heading: "Testing and results",
          body: "Sample runs used a straight segment, a wide curve, and a break in the tape. The straight and the curve stayed on the line. At the break, both sensors went light and the motors stopped. No speed number is claimed here; a real entry would list the measured pace and the surface."
        },
        {
          heading: "Lessons",
          body: "Sensor placement changed the behavior more than another tweak of the speed constants."
        },
        {
          heading: "Future improvements",
          body: "Record the sensor readings while the rover drives so a missed turn can be explained after the run, not only watched."
        }
      ]
    }
  ];

  var experience = [
    {
      id: "code-academy",
      org: "Code Academy",
      role: "Advanced Python Instructor",
      dates: "2025 - 2026",
      summary: "Teaching elementary and middle schoolers foundational programming skills in various languages like Python, Java, and C++.",
      responsibilities: [
        "Led interactive lessons teaching foundational and intermediate coding concepts (loops, conditionals, functions, recursion) to elementary and middle school students.",
        "Guided code-reviews and live mini-projects so students could have hands-on experience on building programs from scratch."
      ],
      skills: ["Python", "Youth Instruction", "Classroom Management"],
      accomplishments: "Taught over 20 students in Advanced Python alone and over 50 students throughout the entire program."
    },
    {
      id: "cs-team",
      org: "Computer Science Team",
      role: "Officer",
      dates: "2026 - Present",
      summary: "Leading the Computer Science Team and teaching them competitive programming concepts.",
      responsibilities: [
        "Organizing weekly meetings by working in a team of 4 officers.",
        "Designing weekly lessons and live problem walkthroughs covering simulation, recursion, prefix-sums, and time & space complexity.",
        "Preparing team members for programming competitions like USACO and Code Quest. "
      ],
      skills: ["Competitive Programming", "Python & C++", "Data Structures and Algorithms"],
      accomplishments: "Leading a team of over 30 members."
    },
    {
      id: "jc-scioly",
      org: "James Clemens Science Olympiad Invitational",
      role: "Engineering CAD Test Writer",
      dates: "2026 - Present",
      summary: "Writing the JC SciOly Invitational test for the Science Olympiad event Engineering CAD.",
      responsibilities: [
        "Designing 3D part and assembly modeling challenges aligned with official SciOly Division C Rules.",
        "Providing accurate multi-view drawings of each part and assembly.",
        "Configuring Onshape classes, assignments, and automated grading for tournament scoring."
      ],
      skills: ["Onshape", "3D CAD Modeling", "Engineering Drawings & GD&T", "Assembly Design"],
      accomplishments: "None"
    }
  ];

  var credentialGroups = [
    {
      id: "programming",
      label: "Programming",
      title: "Python",
      note: "Course completion and official certification are different. Both rows below are samples.",
      items: [
        {
          id: "py-course",
          name: "Intro to Python",
          kind: "Course completion",
          org: "Sample learning provider",
          date: "Year not listed",
          skills: ["Syntax", "Functions", "Reading and writing files", "Small programs"],
          detail: "This row is where a finished course would go. A course-completion record is not the same thing as an official certification.",
          href: "https://example.com",
          hrefLabel: "Verification sample",
          image: "assets/images/certificate-sample.svg",
          imageAlt: "Placeholder plate that reads Sample. This is not a real certificate."
        },
        {
          id: "py-cert",
          name: "Python certification",
          kind: "Official certification",
          org: "Sample board",
          date: "Not held",
          skills: ["The topics of the exam would be listed here"],
          detail: "No official Python certification is claimed. This row shows where a real credential, its issuer, and a verification link would sit.",
          href: "",
          hrefLabel: "",
          image: "assets/images/certificate-sample.svg",
          imageAlt: "Placeholder plate that reads Sample. This is not a real certificate."
        }
      ]
    },
    {
      id: "academic",
      label: "Academic",
      title: "AP classes and WorkKeys",
      note: "No score is shown. Add a number only when it is your result.",
      items: [
        {
          id: "ap-csa",
          name: "AP Computer Science A",
          kind: "Course",
          org: "Sample school",
          date: "Year not listed",
          score: "Not listed",
          skills: ["Java basics would be listed if this were your course"],
          detail: "Sample academic row. No grade and no AP exam score is claimed.",
          href: "",
          hrefLabel: "",
          image: "",
          imageAlt: ""
        },
        {
          id: "ap-physics",
          name: "AP Physics 1",
          kind: "Course",
          org: "Sample school",
          date: "Year not listed",
          score: "Not listed",
          skills: ["Mechanics topics would be listed if this were your course"],
          detail: "Sample academic row. No grade and no AP exam score is claimed.",
          href: "",
          hrefLabel: "",
          image: "",
          imageAlt: ""
        },
        {
          id: "workkeys-math",
          name: "WorkKeys Applied Math",
          kind: "Assessment",
          org: "ACT WorkKeys",
          date: "Year not listed",
          score: "Not listed",
          skills: ["A real entry would name the level you earned"],
          detail: "Sample assessment row. WorkKeys is an assessment record, not a programming certification. No level is claimed.",
          href: "",
          hrefLabel: "",
          image: "",
          imageAlt: ""
        },
        {
          id: "workkeys-docs",
          name: "WorkKeys Workplace Documents",
          kind: "Assessment",
          org: "ACT WorkKeys",
          date: "Year not listed",
          score: "Not listed",
          skills: ["A real entry would name the level you earned"],
          detail: "Sample assessment row. No level is claimed.",
          href: "",
          hrefLabel: "",
          image: "",
          imageAlt: ""
        }
      ]
    },
    {
      id: "recognition",
      label: "Competitions and recognition",
      title: "Extracurriculars",
      note: "These are recognitions, not professional certifications. No award is claimed.",
      items: [
        {
          id: "scioly-award",
          name: "Science Olympiad",
          kind: "Recognition",
          org: "Sample tournament",
          date: "Year not listed",
          event: "Event not listed",
          score: "No award listed",
          skills: [],
          detail: "A medal, placing, or invitation would be described here. This sample does not claim one. A competition award is recognition, not a professional certification.",
          href: "",
          hrefLabel: "",
          image: "",
          imageAlt: ""
        },
        {
          id: "robot-award",
          name: "Robotics scrimmage",
          kind: "Recognition",
          org: "Sample event",
          date: "Year not listed",
          event: "Category not listed",
          score: "No award listed",
          skills: [],
          detail: "Use this row for a real scrimmage or competition result. Nothing is claimed in the sample.",
          href: "",
          hrefLabel: "",
          image: "",
          imageAlt: ""
        },
        {
          id: "code-award",
          name: "Programming contest",
          kind: "Recognition",
          org: "Sample contest",
          date: "Year not listed",
          event: "Division not listed",
          score: "No award listed",
          skills: [],
          detail: "A rank or a problem set would go here only if you competed. This row is a placeholder.",
          href: "",
          hrefLabel: "",
          image: "",
          imageAlt: ""
        }
      ]
    }
  ];

  var projectDialog = document.getElementById("project-dialog");
  var credentialDialog = document.getElementById("credential-dialog");
  var lastFocus = null;

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/\r\n|\r|\n/g, "<br>");
  }

  function escAttr(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/\r\n|\r|\n/g, "&#10;");
  }

  function findProject(id) {
    return projects.filter(function (item) { return item.id === id; })[0];
  }

  function projectImages(project) {
    var source = Array.isArray(project.images) && project.images.length
      ? project.images
      : [project.image];
    return source.filter(Boolean).map(function (item) {
      if (typeof item === "string") {
        return { src: item, alt: project.alt || "" };
      }
      return {
        src: item.src || item.image || "",
        alt: item.alt || item.imageAlt || project.alt || ""
      };
    }).filter(function (item) {
      return item.src;
    });
  }

  function renderTechnicalSpecifications(spec) {
    if (!spec) return "";
    var items = (spec.items || []).map(function (item) {
      return "<li>• " + esc(item) + "</li>";
    }).join("");
    var rows = (spec.parameters || []).map(function (row) {
      return "<tr><td>" + esc(row.parameter) + "</td><td>" + esc(row.value) + "</td></tr>";
    }).join("");
    var table = rows
      ? '<div class="spec-table-wrap"><table class="spec-table"><thead><tr><th scope="col">Parameter</th><th scope="col">Value</th></tr></thead><tbody>' + rows + '</tbody></table></div>'
      : "";
    return (
      '<section class="case-section technical-specifications">' +
        '<h3>Technical Specifications</h3>' +
        '<h4>' + esc(spec.listTitle) + '</h4>' +
        '<ul class="spec-list">' + items + '</ul>' +
        table +
      '</section>'
    );
  }

  function findCredential(id) {
    var found = null;
    credentialGroups.forEach(function (group) {
      group.items.forEach(function (item) {
        if (item.id === id) found = item;
      });
    });
    return found;
  }

  function bindDialog(dialog) {
    dialog.addEventListener("click", function (event) {
      var rect = dialog.getBoundingClientRect();
      var inside = event.clientX >= rect.left && event.clientX <= rect.right &&
        event.clientY >= rect.top && event.clientY <= rect.bottom;
      if (!inside) dialog.close();
    });
    dialog.addEventListener("close", function () {
      document.body.classList.remove("modal-open");
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    });
    dialog.querySelectorAll("[data-close]").forEach(function (button) {
      button.addEventListener("click", function () { dialog.close(); });
    });
  }

  function openDialog(dialog) {
    lastFocus = document.activeElement;
    document.body.classList.add("modal-open");
    dialog.showModal();
  }

  function renderProjects(filter) {
    var gallery = document.getElementById("project-gallery");
    var status = document.getElementById("filter-status");
    if (!gallery) return;
    var visible = projects.filter(function (project) {
      return filter === "all" || project.kind === filter;
    });
    if (!visible.length) {
      gallery.innerHTML = '<li class="empty-note">No projects in this filter.</li>';
    } else {
      gallery.innerHTML = visible.map(function (project) {
        var primaryImage = projectImages(project)[0] || { src: "", alt: "" };
        return (
          '<li data-layout="' + escAttr(project.layout) + '">' +
            '<button type="button" class="project" data-project="' + escAttr(project.id) + '" data-layout="' + escAttr(project.layout) + '">' +
              '<span class="project-media">' +
                '<img src="' + escAttr(primaryImage.src) + '" alt="' + escAttr(primaryImage.alt) + '" width="800" height="640" loading="lazy">' +
              '</span>' +
              '<span class="project-copy">' +
                '<span class="label">' + esc(project.kind) + ' · ' + esc(project.category) + '</span>' +
                '<span class="project-title">' + esc(project.title) + '</span>' +
                '<span class="project-summary">' + esc(project.summary) + '</span>' +
                '<span class="meta">' + esc(project.tools.join("  ·  ")) + '</span>' +
              '</span>' +
            '</button>' +
          '</li>'
        );
      }).join("");
    }
    if (status) {
      var noun = visible.length === 1 ? "project" : "projects";
      var name = filter === "all" ? "all" : filter;
      status.textContent = "Showing " + visible.length + " " + name + " " + noun + ".";
    }
  }

  function openProject(id) {
    var project = findProject(id);
    var body = document.getElementById("project-dialog-body");
    if (!project || !body) return;
    var links = (project.links || []).map(function (link) {
      return '<a href="' + escAttr(link.href) + '" target="_blank" rel="noopener noreferrer">' + esc(link.label) + '</a>';
    }).join("");
    var sections = project.sections.map(function (section) {
      return '<section class="case-section"><h3>' + esc(section.heading) + '</h3><p>' + esc(section.body) + '</p></section>';
    }).join("");
    var figures = projectImages(project).map(function (image) {
      return '<figure class="case-figure"><img src="' + escAttr(image.src) + '" alt="' + escAttr(image.alt) + '"></figure>';
    }).join("");
    body.innerHTML =
      '<p class="label">' + esc(project.kind) + ' · ' + esc(project.category) + '</p>' +
      '<h2 id="project-dialog-title">' + esc(project.title) + '</h2>' +
      '<p>' + esc(project.summary) + '</p>' +
      '<p class="meta">' + esc(project.tools.join("  ·  ")) + '</p>' +
      (links ? '<div class="case-links">' + links + '</div>' : '') +
      (figures ? '<div class="case-gallery">' + figures + '</div>' : '') +
      renderTechnicalSpecifications(project.technicalSpecifications) +
      sections;
    openDialog(projectDialog);
  }

  function renderExperience() {
    var list = document.getElementById("experience-list");
    if (!list) return;
    list.innerHTML = experience.map(function (entry) {
      var duties = entry.responsibilities.map(function (item) {
        return "<li>" + esc(item) + "</li>";
      }).join("");
      return (
        '<article class="entry">' +
          '<button type="button" class="entry-toggle" aria-expanded="false" aria-controls="more-' + escAttr(entry.id) + '">' +
            '<span class="entry-date">' + esc(entry.dates) + '</span>' +
            '<span class="entry-id"><span class="entry-org">' + esc(entry.org) + '</span>' +
            '<span class="entry-role">' + esc(entry.role) + '</span></span>' +
            '<span class="plus" aria-hidden="true"></span>' +
            '<span class="entry-summary">' + esc(entry.summary) + '</span>' +
          '</button>' +
          '<div class="entry-more" id="more-' + escAttr(entry.id) + '" hidden>' +
            '<div class="detail-block"><p class="label">Responsibilities</p><ul>' + duties + '</ul></div>' +
            '<div class="detail-block"><p class="label">Skills</p><p class="meta">' + esc(entry.skills.join("  ·  ")) + '</p></div>' +
            '<div class="detail-block"><p class="label">Accomplishments</p><p>' + esc(entry.accomplishments) + '</p></div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderCredentials() {
    var root = document.getElementById("credential-groups");
    if (!root) return;
    root.innerHTML = credentialGroups.map(function (group) {
      var items = group.items.map(function (item) {
        return (
          '<button type="button" class="cred" data-credential="' + escAttr(item.id) + '">' +
            '<span class="label">' + esc(item.kind) + '</span>' +
            '<span class="cred-name">' + esc(item.name) + '</span>' +
            '<span class="cred-org">' + esc(item.org) + '</span>' +
            '<span class="cred-date">' + esc(item.date) + '</span>' +
          '</button>'
        );
      }).join("");
      return (
        '<section aria-labelledby="group-' + escAttr(group.id) + '">' +
          '<p class="label">' + esc(group.label) + '</p>' +
          '<h3 class="group-title" id="group-' + escAttr(group.id) + '">' + esc(group.title) + '</h3>' +
          '<p class="group-note">' + esc(group.note) + '</p>' +
          '<div class="cred-list">' + items + '</div>' +
        '</section>'
      );
    }).join("");
  }

  function openCredential(id) {
    var item = findCredential(id);
    var body = document.getElementById("credential-dialog-body");
    if (!item || !body) return;
    var score = item.score ? '<p class="meta">Result · ' + esc(item.score) + '</p>' : '';
    var eventLine = item.event ? '<p class="meta">Event · ' + esc(item.event) + '</p>' : '';
    var skills = item.skills && item.skills.length
      ? '<div class="detail-block"><p class="label">Skills and topics</p><p class="meta">' + esc(item.skills.join("  ·  ")) + '</p></div>'
      : '';
    var link = item.href
      ? '<p><a href="' + escAttr(item.href) + '" target="_blank" rel="noopener noreferrer">' + esc(item.hrefLabel) + '</a></p>'
      : '';
    var figure = item.image
      ? '<figure class="case-figure"><img src="' + escAttr(item.image) + '" alt="' + escAttr(item.imageAlt) + '"></figure>'
      : '';
    body.innerHTML =
      '<p class="label">' + esc(item.kind) + ' · Sample</p>' +
      '<h2 id="credential-dialog-title">' + esc(item.name) + '</h2>' +
      '<p>' + esc(item.org) + '</p>' +
      '<p class="meta">' + esc(item.date) + '</p>' +
      score +
      eventLine +
      '<p class="callout">' + esc(item.detail) + '</p>' +
      skills +
      link +
      figure;
    openDialog(credentialDialog);
  }

  renderExperience();
  renderProjects("all");
  renderCredentials();
  bindDialog(projectDialog);
  bindDialog(credentialDialog);

  document.querySelectorAll(".filter").forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");
      document.querySelectorAll(".filter").forEach(function (other) {
        other.setAttribute("aria-pressed", other === button ? "true" : "false");
      });
      renderProjects(filter);
    });
  });

  document.getElementById("project-gallery").addEventListener("click", function (event) {
    var button = event.target.closest("[data-project]");
    if (!button) return;
    openProject(button.getAttribute("data-project"));
  });

  document.getElementById("experience-list").addEventListener("click", function (event) {
    var button = event.target.closest(".entry-toggle");
    if (!button) return;
    var panel = document.getElementById(button.getAttribute("aria-controls"));
    var open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", open ? "false" : "true");
    if (panel) panel.hidden = open;
  });

  document.getElementById("credential-groups").addEventListener("click", function (event) {
    var button = event.target.closest("[data-credential]");
    if (!button) return;
    openCredential(button.getAttribute("data-credential"));
  });
})();
