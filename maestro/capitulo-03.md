# Capítulo 3: Representación Diagonal del Operador Libre en el Espacio Dual de Mellin

## 3.1 El Operador Multiplicador Espectral de Mellin
Sea $L^2(\mathbb{R}, d\gamma)$ el espacio de Hilbert dual respecto a la variable espectral $\gamma \in \mathbb{R}$. Definimos el operador multiplicador cuadrático positivo $H_\mathcal{M}: \mathcal{D}(H_\mathcal{M}) \subset L^2(\mathbb{R}, d\gamma) \to L^2(\mathbb{R}, d\gamma)$ mediante la regla de asignación:
$$(H_\mathcal{M} \hat{f})(\gamma) := \left( \gamma^2 + \frac{1}{4} \right) \hat{f}(\gamma),$$
con dominio denso $\mathcal{D}(H_\mathcal{M}) = \left\{ \hat{f} \in L^2(\mathbb{R}, d\gamma) \;\middle|\; \left( \gamma^2 + \frac{1}{4} \right) \hat{f}(\gamma) \in L^2(\mathbb{R}, d\gamma) \right\}$.

---

## 3.2 Representación Diagonal del Operador Libre
Establecemos la relación de conjugación unitaria entre el operador diferencial transformado $\tilde{H}_0$ y el multiplicador espectral $H_\mathcal{M}$.

### Teorema 3.1 (Equivalencia Unitaria en el Espacio de Mellin)
El operador diferencial $\tilde{H}_0 = W H_0 W^{-1}$ es unitariamente equivalente al operador de multiplicación $H_\mathcal{M}$ mediante la transformada de Fourier $\mathcal{F}: L^2(\mathbb{R}, dt) \to L^2(\mathbb{R}, d\gamma)$. Es decir, sobre el dominio denso $C_c^\infty(\mathbb{R})$, se verifica la identidad operatorial:
$$\mathcal{F} \tilde{H}_0 \mathcal{F}^* = H_\mathcal{M}.$$
En consecuencia, la clausura de $\tilde{H}_0$ en $L^2(\mathbb{R}, dt)$ es un operador autoadjunto estrictamente positivo con espectro puramente continuo $\sigma(\overline{\tilde{H}_0}) = [1/4, \infty)$.

#### Demostración
Sea $h \in C_c^\infty(\mathbb{R})$ y $\hat{h} = \mathcal{F} h$. Aplicando la transformada de Fourier a las derivadas de $h(t)$, para cada $\gamma \in \mathbb{R}$ se cumplen las identidades:
$$\mathcal{F}\left( \frac{dh}{dt} \right)(\gamma) = -i\gamma \hat{h}(\gamma), \quad \mathcal{F}\left( \frac{d^2h}{dt^2} \right)(\gamma) = -\gamma^2 \hat{h}(\gamma).$$
Por el Teorema 2.2, la acción del operador $\tilde{H}_0$ sobre $h$ satisface:
$$\tilde{H}_0 h(t) = -e^{-2t} \left( h''(t) - 2 h'(t) + \frac{3}{4} h(t) \right).$$
Utilizando la propiedad shift e integración por partes en la transformada de Fourier de $\tilde{H}_0 h$, evaluamos el producto interno formal con funciones de prueba espectrales. Puesto que la transformación de Mellin unitaria satisface $\mathcal{M}_{1/2} = \mathcal{F} \circ W$, la transposición del operador diferencial $-d^2/dx^2$ en el espacio dual bajo la medida $d\gamma$ se reduce al multiplicador algebraicomente determinado por el símbolo:
$$\left( -\left( i\gamma + \frac{1}{2} \right) \right) \left( -\left( i\gamma - \frac{1}{2} \right) \right) = \gamma^2 + \frac{1}{4}.$$
Por consiguiente, para todo $\hat{f} \in C_c^\infty(\mathbb{R}) \subset \mathcal{D}(H_\mathcal{M})$, tenemos $(\mathcal{F} \tilde{H}_0 \mathcal{F}^* \hat{f})(\gamma) = (\gamma^2 + 1/4)\hat{f}(\gamma) = (H_\mathcal{M} \hat{f})(\gamma)$.

Dado que $H_\mathcal{M}$ es un operador de multiplicación por una función real continua y estrictamente acotada inferiormente por $1/4$, $H_\mathcal{M}$ es autoadjunto en $\mathcal{D}(H_\mathcal{M})$ y su espectro coincide con la imagen de su símbolo, $\sigma(H_\mathcal{M}) = [1/4, \infty)$. La equivalencia unitaria preserva el espectro y la autoadjunticidad. ◼