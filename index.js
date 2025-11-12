  (function () {
        const tbody = document.querySelector(".details");

        if (!tbody) return;

        // Helper to create a cell with Tailwind classes
        const createCell = (text, extraClasses = "") => {
          const td = document.createElement("td");
          td.className = `px-4 py-4 whitespace-normal text-sm text-gray-700 ${extraClasses}`;
          td.textContent = text;
          return td;
        };

        // Helper to create completed badge
        const createCompletedCell = (completed) => {
          const td = document.createElement("td");
          td.className = "px-4 py-4 whitespace-nowrap text-sm";
          const span = document.createElement("span");
          span.className = completed
            ? "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"
            : "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800";
          span.textContent = completed ? "Yes" : "No";
          td.appendChild(span);
          return td;
        };

        // Show loading state (already present in markup) and then fetch
        const loadData = async () => {
          try {
            const res = await fetch("https://jsonplaceholder.typicode.com/todos");
            if (!res.ok) throw new Error("Network response was not ok");
            const data = await res.json();

            // Clear loading row
            tbody.innerHTML = "";

            const fragment = document.createDocumentFragment();

            data.forEach((todo) => {
              const tr = document.createElement("tr");
              tr.className = "bg-white hover:bg-gray-50";

              // userId
              tr.appendChild(createCell(todo.userId));

              // id
              tr.appendChild(createCell(todo.id));

              // title
              tr.appendChild(createCell(todo.title));

              // completed
              tr.appendChild(createCompletedCell(todo.completed));

              fragment.appendChild(tr);
            });

            tbody.appendChild(fragment);
          } catch (err) {
            // Replace tbody with error message
            tbody.innerHTML = "";
            const tr = document.createElement("tr");
            const td = document.createElement("td");
            td.colSpan = 4;
            td.className = "px-4 py-6 text-center text-sm text-red-600";
            td.textContent = "Failed to load data. Network response was not ok.";
            tr.appendChild(td);
            tbody.appendChild(tr);
            console.error(err);
          }
        };

        // Kick off data loading
        loadData();
      })();