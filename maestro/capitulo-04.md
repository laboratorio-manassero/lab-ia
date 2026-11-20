# Capítulo 4: Involución Espectral y Simetría sobre la Línea Crítica

## 4.1 El Operador de Involución en la Representación Logarítmica
En la representación de Hilbert $\mathcal{H} = L^2(\mathbb{R}, dt)$ establecida en los capítulos precedentes, introducimos la estructura de involución analítica asociada a la reflexión respecto a la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$.

### Definición 4.1 (Operador de Involución Paritaria)
Definimos el operador lineal $J: L^2(\mathbb{R}, dt) \to L^2(\mathbb{R}, dt)$ mediante la acción de reflexión temporal:
$$(Jh)(t) := h(-t), \quad \text{para casi todo } t \in \mathbb{R}.$$
Asimismo, denotamos por $\mathcal{H}_+ = \{h \in L^2(\mathbb{R}, dt) \mid Jh = h\}$ y $\mathcal{H}_- = \{h \in L^2(\mathbb{R}, dt) \mid Jh = -h\}$ los subespacios cerrados ortogonales de funciones pares e impares, respectivamente.

---

## 4.2 Anti-conmutación con el Generador Infinitesimal
Analizamos la interacción algebraica entre el operador de involución $J$ y el generador autoadjunto de dilación $A = -i \frac{d}{dt}$ con dominio $\mathcal{D}(A) = H^1(\mathbb{R})$.

### Lema 4.1 (Estructura de Anti-conmutación y Simetría Espectral)
El operador de involución $J$ es unitario y autoadjunto en $L^2(\mathbb{R}, dt)$ y satisface la relación de anti-conmutación exacta con el generador $A$:
$$JA = -AJ \quad \text{sobre } \mathcal{D}(A) = H^1(\mathbb{R}).$$
En consecuencia, el espectro de $A$ es simétrico respecto al origen y $J$ transforma las proyecciones espectrales de $A$ según $J E(\Omega) J = E(-\Omega)$ para todo boreliano $\Omega \subset \mathbb{R}$.

#### Demostración
Para toda función test $h \in C_c^\infty(\mathbb{R})$, la preservación del producto escalar mediante el cambio de variable $u = -t$ establece que $\langle Jh, Jg \rangle_{L^2} = \int_{-\infty}^\infty h(-t)\overline{g(-t)}\,dt = \int_{-\infty}^\infty h(u)\overline{g(u)}\,du = \langle h, g \rangle_{L^2}$. Dado que $J^2 = I$, se deduce que $J = J^* = J^{-1}$, de modo que $J$ es unitario y autoadjunto.

Cálculo directo sobre el dominio denso $C_c^\infty(\mathbb{R})$ muestra:
$$(A_0 J h)(t) = -i \frac{d}{dt}(h(-t)) = i h'(-t) = -\left(J \left(-i h'\right)\right)(t) = -(J A_0 h)(t).$$
Por la densidad de $C_c^\infty(\mathbb{R})$ en la norma del grafo de $A$, la igualdad $JA = -AJ$ se extiende trivialmente a todo el dominio de Sobolev $\mathcal{D}(A) = H^1(\mathbb{R})$.

Aplicando la transformada de Fourier $\mathcal{F}$, se verifica que $\mathcal{F} J = J \mathcal{F}$. Dado que $\mathcal{F} A \mathcal{F}^{-1} = M_\gamma$ (operador de multiplicación por $\gamma$), la anti-conmutación equivale a $J M_\gamma = -M_\gamma J$. Así, para todo subconjunto boreliano $\Omega \subset \mathbb{R}$ y su medida espectral asociada $E(\Omega) = \mathcal{F}^{-1} \chi_\Omega \mathcal{F}$, se concluye $J E(\Omega) J = E(-\Omega)$. ◼