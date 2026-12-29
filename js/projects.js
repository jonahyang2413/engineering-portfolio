/* Placeholder content. Replace these objects with your own records.
   Sample entries are layout only. They are not real credentials. */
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
      image: "assets/images/vehicle.jpg",
      alt: "Science Olympiad electric vehicle engineering project",
      sections: [
        {
          heading: "Problem",
          body: "Science Olympiad's Electric Vehicle event challenges teams to design and build an autonomous vehicle that pushes a water bottle a specific distance beyond a designated line, and reverses to stop near a target point."
        },
        {
          heading: "Goals",
          body: "Develop a reliable and programmable vehicle capable of precise forward and reverse movement. Prioritize repeatable performance and follow Science Olympiad competition rules."
        },
        {
          heading: "Design and planning",
          body: "Planned a compact vehicle architecture around an Arduino Nano microcontroller, 2 N20 DC motors, a DRV8833 motor driver, and a four-cell AA battery holder. Designed the electrical system to provide controlled motor operation while accounting for mechanical stability, component compatibility, and competition restrictions."
        },
        {
          heading: "Development and implementation",
          body: "Static HTML stores the entries so the page can be opened from a folder. A short script filters entries by tag. There is no server and no database. The architecture is one document, one stylesheet, and one script."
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
          heading: "Lessons",
          body: "A notebook fails if writing an entry takes longer than the test it describes. Fewer fields kept the page in use."
        },
        {
          heading: "Future improvements",
          body: "Add a way to attach one photo per entry, and export the notes as a single file you can hand to someone else."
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
      links: [{ label: "Repository sample", href: "https://example.com" }],
      sections: [
        {
          heading: "Problem",
          body: "Textbook orbits look finished. The interesting part is the step where a slightly wrong starting speed turns a closed path into a spiral."
        },
        {
          heading: "Development and implementation",
          body: "Each frame advances position with the current velocity, then updates velocity from the pull toward the origin. The loop is explicit so a single step can be printed and checked. Drawing uses a canvas, and the numbers underneath stay in ordinary Python lists."
        },
        {
          heading: "Testing and results",
          body: "A circular case with the matching speed stays near a constant radius. A slower start falls inward. Energy is not perfectly conserved because the step is simple, and that error is reported beside the plot instead of being hidden."
        },
        {
          heading: "Lessons",
          body: "A visible error budget matters more than a smoother curve. The coarse method is good enough to learn from and honest about its drift."
        },
        {
          heading: "Future improvements",
          body: "Swap in a smaller step or a better integrator, and compare how fast the reported energy drifts."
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
      sections: [
        {
          heading: "Problem",
          body: "Parts for a class build lived in a cart, a drawer, and a message thread. Nobody could say how many sensors were still free."
        },
        {
          heading: "Goals",
          body: "Answer three questions quickly: what the part is, how many are left, and which machine they belong to."
        },
        {
          heading: "Development and implementation",
          body: "A CSV file is the source of truth so the list can be edited without a special app. A short script prints low stock and checks that every row has a name, a quantity, and a use. The interface is the terminal on purpose."
        },
        {
          heading: "Challenges",
          body: "People wrote quantities as words. The script rejects a row it cannot read and prints the line number, which is more useful than a silent zero."
        },
        {
          heading: "Future improvements",
          body: "Add a column for the last person who took a part, still stored in the same plain file."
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
    },
    {
      id: "four-bar",
      title: "Desktop Linkage",
      kind: "physical",
      category: "Mechanical engineering",
      summary: "A four-bar linkage cut to lift a small platform through a short, repeatable arc.",
      tools: ["Card stock", "Fasteners", "Calipers"],
      layout: "portrait",
      image: "assets/images/linkage.svg",
      alt: "Technical plate of a four-bar linkage with two ground pivots and a coupler.",
      links: [{ label: "Sketch sample", href: "https://example.com" }],
      sections: [
        {
          heading: "Problem",
          body: "The platform needed to rise and move forward a short distance, then return to the same rest pose, using one crank."
        },
        {
          heading: "Design and planning",
          body: "A four-bar was chosen because the path is set by the link lengths. The ground link is the desk edge. The crank is the input. The coupler carries the platform. Lengths were checked on paper so the coupler could pass the top of the arc without locking."
        },
        {
          heading: "Components and materials",
          body: "Sample build: card links, eyelets at the joints, and a base strip taped to the desk. A later version would move the same lengths into a stiffer material."
        },
        {
          heading: "Testing and results",
          body: "The crank turned through the planned half-turn without a toggle lock. The platform's rest position repeated closely enough to line up with a pencil mark. A real entry would replace that sentence with a measured offset."
        },
        {
          heading: "Lessons",
          body: "Joint slop, not link length, was the main source of the miss. Tightening the pivots did more than redrawing the crank."
        }
      ]
    },
    {
      id: "light-seeker",
      title: "Light Seeker",
      kind: "physical",
      category: "Electrical engineering",
      summary: "A small circuit that compares two light sensors and turns a motor toward the brighter side.",
      tools: ["Photoresistors", "Comparator", "DC motor"],
      layout: "portrait",
      image: "assets/images/circuit.svg",
      alt: "Schematic plate with a battery, a resistor, and a lamp symbol in a simple loop.",
      links: [{ label: "Schematic sample", href: "https://example.com" }],
      sections: [
        {
          heading: "Problem",
          body: "A cart with no program had to yaw toward a lamp and ignore ordinary room light."
        },
        {
          heading: "Design and planning",
          body: "Two photoresistors form a divider. A comparator reads which side is brighter and drives the motor in that direction. A threshold keeps the motor still when the two sides nearly match, so the cart does not chatter under flat light."
        },
        {
          heading: "Components and materials",
          body: "Sample list: two photoresistors, a comparator, a small DC motor, a battery, and a breadboard. The motor is geared down so the cart creeps instead of spinning past the lamp."
        },
        {
          heading: "Challenges and troubleshooting",
          body: "The first build ran toward the darker side because the inputs were swapped. A second problem was room light strong enough to saturate both sensors. Shading the sensors from above made the lamp the brightest thing they could see."
        },
        {
          heading: "Testing and results",
          body: "With the lamp on the left, the cart yawed left and settled. With the lamp moved, it followed. Under even light it stayed put. No angle or current is listed, because this sample was not measured that way."
        },
        {
          heading: "Lessons",
          body: "The wiring error was obvious only after the behavior was described out loud: it was consistent, and consistently backward."
        },
        {
          heading: "Future improvements",
          body: "Add a second motor so the cart can travel toward the lamp instead of only turning in place."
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
      .replace(/"/g, "&quot;");
  }

  function findProject(id) {
    return projects.filter(function (item) { return item.id === id; })[0];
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
        return (
          '<li data-layout="' + esc(project.layout) + '">' +
            '<button type="button" class="project" data-project="' + esc(project.id) + '" data-layout="' + esc(project.layout) + '">' +
              '<span class="project-media">' +
                '<img src="' + esc(project.image) + '" alt="' + esc(project.alt) + '" width="800" height="640" loading="lazy">' +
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
      return '<a href="' + esc(link.href) + '" target="_blank" rel="noopener noreferrer">' + esc(link.label) + '</a>';
    }).join("");
    var sections = project.sections.map(function (section) {
      return '<section class="case-section"><h3>' + esc(section.heading) + '</h3><p>' + esc(section.body) + '</p></section>';
    }).join("");
    body.innerHTML =
      '<p class="label">' + esc(project.kind) + ' · ' + esc(project.category) + '</p>' +
      '<h2 id="project-dialog-title">' + esc(project.title) + '</h2>' +
      '<p>' + esc(project.summary) + '</p>' +
      '<p class="meta">' + esc(project.tools.join("  ·  ")) + '</p>' +
      (links ? '<div class="case-links">' + links + '</div>' : '') +
      '<figure class="case-figure"><img src="' + esc(project.image) + '" alt="' + esc(project.alt) + '"></figure>' +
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
          '<button type="button" class="entry-toggle" aria-expanded="false" aria-controls="more-' + esc(entry.id) + '">' +
            '<span class="entry-date">' + esc(entry.dates) + '</span>' +
            '<span class="entry-id"><span class="entry-org">' + esc(entry.org) + '</span>' +
            '<span class="entry-role">' + esc(entry.role) + '</span></span>' +
            '<span class="plus" aria-hidden="true"></span>' +
            '<span class="entry-summary">' + esc(entry.summary) + '</span>' +
          '</button>' +
          '<div class="entry-more" id="more-' + esc(entry.id) + '" hidden>' +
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
          '<button type="button" class="cred" data-credential="' + esc(item.id) + '">' +
            '<span class="label">' + esc(item.kind) + '</span>' +
            '<span class="cred-name">' + esc(item.name) + '</span>' +
            '<span class="cred-org">' + esc(item.org) + '</span>' +
            '<span class="cred-date">' + esc(item.date) + '</span>' +
          '</button>'
        );
      }).join("");
      return (
        '<section aria-labelledby="group-' + esc(group.id) + '">' +
          '<p class="label">' + esc(group.label) + '</p>' +
          '<h3 class="group-title" id="group-' + esc(group.id) + '">' + esc(group.title) + '</h3>' +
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
      ? '<p><a href="' + esc(item.href) + '" target="_blank" rel="noopener noreferrer">' + esc(item.hrefLabel) + '</a></p>'
      : '';
    var figure = item.image
      ? '<figure class="case-figure"><img src="' + esc(item.image) + '" alt="' + esc(item.imageAlt) + '"></figure>'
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
